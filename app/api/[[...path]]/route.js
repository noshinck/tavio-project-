import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import clientPromise from '@/lib/mongodb';

const DB_NAME = process.env.DB_NAME || 'tavio';

// Helper to get database
async function getDb() {
  const client = await clientPromise;
  return client.db(DB_NAME);
}

// Helper for CORS headers
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

// Main API handler
export async function GET(request, { params }) {
  const path = params?.path || [];
  const pathString = path.join('/');

  try {
    // Health check
    if (pathString === 'health' || pathString === '') {
      return NextResponse.json({ 
        status: 'ok', 
        service: 'Tavio API',
        timestamp: new Date().toISOString()
      }, { headers: corsHeaders() });
    }

    // Get card profile by card UID
    // GET /api/cards/:cardId
    if (path[0] === 'cards' && path.length === 2) {
      const cardId = path[1];
      const db = await getDb();
      
      // Find the card
      const card = await db.collection('cards').findOne({ card_uid: cardId });
      
      if (!card) {
        return NextResponse.json(
          { error: 'Card not found' },
          { status: 404, headers: corsHeaders() }
        );
      }
      
      if (card.status === 'unclaimed') {
        return NextResponse.json(
          { error: 'Unclaimed card', redirect: `/setup?card=${cardId}` },
          { status: 200, headers: corsHeaders() }
        );
      }
      
      if (card.status === 'deactivated') {
        return NextResponse.json(
          { error: 'Card has been deactivated' },
          { status: 200, headers: corsHeaders() }
        );
      }
      
      // Get user and profile
      const user = await db.collection('users').findOne({ id: card.user_id });
      const profile = await db.collection('profiles').findOne({ user_id: card.user_id });
      const links = await db.collection('profile_links').find({ profile_id: profile?.id }).toArray();
      
      // Log the scan
      await db.collection('card_scans').insertOne({
        id: uuidv4(),
        card_uid: cardId,
        scanned_at: new Date(),
        method: 'direct',
      });
      
      return NextResponse.json({
        id: card.id,
        status: card.status,
        user: user ? {
          full_name: user.full_name,
          avatar_url: user.avatar_url,
        } : null,
        profile: profile ? {
          bio: profile.bio,
          job_title: profile.job_title,
          company: profile.company,
          location: profile.location,
          cover_color: profile.cover_color || '#2A5C45',
          theme: profile.theme || 'dark',
          is_public: profile.is_public,
        } : null,
        links: links.map(l => ({
          platform: l.platform,
          value: l.value,
          label: l.label,
          is_active: l.is_active,
        })),
      }, { headers: corsHeaders() });
    }

    // Get user's cards
    // GET /api/users/:userId/cards
    if (path[0] === 'users' && path[2] === 'cards') {
      const userId = path[1];
      const db = await getDb();
      const cards = await db.collection('cards').find({ user_id: userId }).toArray();
      
      return NextResponse.json(cards, { headers: corsHeaders() });
    }

    // Get card analytics
    // GET /api/cards/:cardId/analytics
    if (path[0] === 'cards' && path[2] === 'analytics') {
      const cardId = path[1];
      const db = await getDb();
      
      const scans = await db.collection('card_scans')
        .find({ card_uid: cardId })
        .sort({ scanned_at: -1 })
        .limit(100)
        .toArray();
      
      const totalScans = await db.collection('card_scans').countDocuments({ card_uid: cardId });
      
      return NextResponse.json({
        total_scans: totalScans,
        recent_scans: scans,
      }, { headers: corsHeaders() });
    }

    return NextResponse.json(
      { error: 'Not found' },
      { status: 404, headers: corsHeaders() }
    );
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: corsHeaders() }
    );
  }
}

export async function POST(request, { params }) {
  const path = params?.path || [];
  const pathString = path.join('/');

  try {
    const body = await request.json();

    // Activate a card
    // POST /api/cards/activate
    if (pathString === 'cards/activate') {
      const { cardId, fullName, jobTitle, company, location, bio, links, theme } = body;
      const db = await getDb();
      
      // Create or get user (simplified - in production use Supabase Auth)
      const userId = uuidv4();
      const now = new Date();
      
      await db.collection('users').insertOne({
        id: userId,
        email: `${cardId}@tavio.in`, // Placeholder
        full_name: fullName,
        avatar_url: null,
        plan: 'free',
        created_at: now,
        updated_at: now,
      });
      
      // Create profile
      const profileId = uuidv4();
      await db.collection('profiles').insertOne({
        id: profileId,
        user_id: userId,
        bio: bio || '',
        job_title: jobTitle || '',
        company: company || '',
        location: location || '',
        cover_color: '#2A5C45',
        theme: theme || 'dark',
        is_public: true,
        updated_at: now,
      });
      
      // Create profile links
      if (links && typeof links === 'object') {
        const linkDocs = Object.entries(links)
          .filter(([_, value]) => value)
          .map(([platform, value], index) => ({
            id: uuidv4(),
            profile_id: profileId,
            platform,
            value,
            label: platform.charAt(0).toUpperCase() + platform.slice(1),
            display_order: index,
            is_active: true,
          }));
        
        if (linkDocs.length > 0) {
          await db.collection('profile_links').insertMany(linkDocs);
        }
      }
      
      // Update or create card
      const existingCard = await db.collection('cards').findOne({ card_uid: cardId });
      
      if (existingCard) {
        await db.collection('cards').updateOne(
          { card_uid: cardId },
          {
            $set: {
              user_id: userId,
              status: 'active',
              claimed_at: now,
            }
          }
        );
      } else {
        // Create new card entry for demo purposes
        await db.collection('cards').insertOne({
          id: uuidv4(),
          card_uid: cardId || 'demo',
          user_id: userId,
          status: 'active',
          batch_id: 'demo-batch',
          claimed_at: now,
          created_at: now,
        });
      }
      
      return NextResponse.json({
        success: true,
        cardId: cardId || 'demo',
        profileUrl: `/c/${cardId || 'demo'}`,
      }, { headers: corsHeaders() });
    }

    // Create a new card (admin use)
    // POST /api/cards
    if (pathString === 'cards') {
      const { card_uid, batch_id } = body;
      const db = await getDb();
      
      const card = {
        id: uuidv4(),
        card_uid: card_uid || uuidv4().slice(0, 8),
        user_id: null,
        status: 'unclaimed',
        batch_id: batch_id || 'default',
        claimed_at: null,
        created_at: new Date(),
      };
      
      await db.collection('cards').insertOne(card);
      
      return NextResponse.json(card, { headers: corsHeaders() });
    }

    // Update profile
    // POST /api/profiles/:profileId
    if (path[0] === 'profiles' && path.length === 2) {
      const profileId = path[1];
      const db = await getDb();
      
      const updateData = {
        ...body,
        updated_at: new Date(),
      };
      
      await db.collection('profiles').updateOne(
        { id: profileId },
        { $set: updateData }
      );
      
      return NextResponse.json({ success: true }, { headers: corsHeaders() });
    }

    return NextResponse.json(
      { error: 'Not found' },
      { status: 404, headers: corsHeaders() }
    );
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500, headers: corsHeaders() }
    );
  }
}

export async function PUT(request, { params }) {
  // Alias to POST for updates
  return POST(request, { params });
}

export async function DELETE(request, { params }) {
  const path = params?.path || [];

  try {
    // Delete a profile link
    // DELETE /api/profile-links/:linkId
    if (path[0] === 'profile-links' && path.length === 2) {
      const linkId = path[1];
      const db = await getDb();
      
      await db.collection('profile_links').deleteOne({ id: linkId });
      
      return NextResponse.json({ success: true }, { headers: corsHeaders() });
    }

    return NextResponse.json(
      { error: 'Not found' },
      { status: 404, headers: corsHeaders() }
    );
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: corsHeaders() }
    );
  }
}
