import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/dashboard';

  // Always use the public base URL for redirects
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://tavio-preview.preview.emergentagent.com';

  if (code) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      
      if (error) {
        console.error('Auth error:', error);
        return NextResponse.redirect(`${baseUrl}/login?error=auth_failed`);
      }
      
      if (data.user) {
        // Check if user exists in our users table, if not create them
        const { data: existingUser } = await supabase
          .from('users')
          .select('id')
          .eq('id', data.user.id)
          .single();
        
        if (!existingUser) {
          // Create user in our table
          await supabase.from('users').insert({
            id: data.user.id,
            email: data.user.email,
            full_name: data.user.user_metadata?.full_name || data.user.user_metadata?.name || '',
            avatar_url: data.user.user_metadata?.avatar_url || data.user.user_metadata?.picture || null,
            plan: 'free',
          });
          
          // Also create a default profile
          await supabase.from('profiles').insert({
            user_id: data.user.id,
            bio: '',
            job_title: '',
            company: '',
            location: '',
            theme: 'dark',
            cover_color: '#2A5C45',
            is_public: true,
          });
        }
        
        // Redirect to the dashboard or specified next page
        return NextResponse.redirect(`${baseUrl}${next}`);
      }
    } catch (err) {
      console.error('Callback error:', err);
      return NextResponse.redirect(`${baseUrl}/login?error=callback_failed`);
    }
  }

  // Return the user to login with error
  return NextResponse.redirect(`${baseUrl}/login?error=no_code`);
}
