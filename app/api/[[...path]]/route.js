import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client for server-side operations
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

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
      
      // Find the card
      const { data: card, error: cardError } = await supabase
        .from('cards')
        .select('*')
        .eq('card_uid', cardId)
        .single();
      
      if (cardError || !card) {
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
      
      // Get user
      const { data: user } = await supabase
        .from('users')
        .select('full_name, avatar_url')
        .eq('id', card.user_id)
        .single();
      
      // Get profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', card.user_id)
        .single();
      
      // Get links
      const { data: links } = await supabase
        .from('profile_links')
        .select('platform, value, label, is_active')
        .eq('profile_id', profile?.id)
        .eq('is_active', true)
        .order('display_order');
      
      // Log the scan
      await supabase.from('card_scans').insert({
        id: uuidv4(),
        card_uid: cardId,
        scanned_at: new Date().toISOString(),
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
        links: links || [],
      }, { headers: corsHeaders() });
    }

    // Get user's cards
    // GET /api/users/:userId/cards
    if (path[0] === 'users' && path[2] === 'cards') {
      const userId = path[1];
      
      const { data: cards } = await supabase
        .from('cards')
        .select('*')
        .eq('user_id', userId);
      
      return NextResponse.json(cards || [], { headers: corsHeaders() });
    }

    // Get card analytics
    // GET /api/cards/:cardId/analytics
    if (path[0] === 'cards' && path[2] === 'analytics') {
      const cardId = path[1];
      
      const { data: scans } = await supabase
        .from('card_scans')
        .select('*')
        .eq('card_uid', cardId)
        .order('scanned_at', { ascending: false })
        .limit(100);
      
      const { count: totalScans } = await supabase
        .from('card_scans')
        .select('*', { count: 'exact', head: true })
        .eq('card_uid', cardId);
      
      return NextResponse.json({
        total_scans: totalScans || 0,
        recent_scans: scans || [],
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
      const { cardId, userId, fullName, jobTitle, company, location, bio, links, theme } = body;
      const now = new Date().toISOString();
      
      let finalUserId = userId;
      
      // If no userId provided, create a temporary user
      if (!finalUserId) {
        finalUserId = uuidv4();
        await supabase.from('users').insert({
          id: finalUserId,
          email: `${cardId}@tavio.temp`,
          full_name: fullName,
          avatar_url: null,
          plan: 'free',
          created_at: now,
          updated_at: now,
        });
      } else {
        // Update existing user's name if provided
        if (fullName) {
          await supabase
            .from('users')
            .update({ full_name: fullName, updated_at: now })
            .eq('id', finalUserId);
        }
      }
      
      // Create profile
      const profileId = uuidv4();
      await supabase.from('profiles').insert({
        id: profileId,
        user_id: finalUserId,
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
          await supabase.from('profile_links').insert(linkDocs);
        }
      }
      
      // Check if card exists
      const { data: existingCard } = await supabase
        .from('cards')
        .select('id')
        .eq('card_uid', cardId)
        .single();
      
      if (existingCard) {
        // Update existing card
        await supabase
          .from('cards')
          .update({
            user_id: finalUserId,
            status: 'active',
            claimed_at: now,
          })
          .eq('card_uid', cardId);
      } else {
        // Create new card entry
        await supabase.from('cards').insert({
          id: uuidv4(),
          card_uid: cardId || `demo-${uuidv4().slice(0, 8)}`,
          user_id: finalUserId,
          status: 'active',
          batch_id: 'manual',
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
      const now = new Date().toISOString();
      
      const card = {
        id: uuidv4(),
        card_uid: card_uid || uuidv4().slice(0, 8),
        user_id: null,
        status: 'unclaimed',
        batch_id: batch_id || 'default',
        claimed_at: null,
        created_at: now,
      };
      
      await supabase.from('cards').insert(card);
      
      return NextResponse.json(card, { headers: corsHeaders() });
    }

    // Update profile
    // POST /api/profiles/:profileId
    if (path[0] === 'profiles' && path.length === 2) {
      const profileId = path[1];
      
      const updateData = {
        ...body,
        updated_at: new Date().toISOString(),
      };
      
      await supabase
        .from('profiles')
        .update(updateData)
        .eq('id', profileId);
      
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
      
      await supabase
        .from('profile_links')
        .delete()
        .eq('id', linkId);
      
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
