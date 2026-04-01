import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore);
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');
    
    if (!query || query.trim().length < 2) {
      return NextResponse.json({ users: [] });
    }
    
    const searchTerm = `%${query.trim()}%`;
    
    // Search users by username or display name
    const { data: users, error } = await supabase
      .from('profiles')
      .select(`
        id,
        username,
        display_name,
        avatar_url,
        verified,
        premium_status
      `)
      .or(`username.ilike.${searchTerm},display_name.ilike.${searchTerm}`)
      .eq('is_public', true)
      .order('premium_status', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(10);
    
    if (error) {
      console.error('[Search API] Error:', error);
      return Response.json({ error: 'Search failed' }, { status: 500 });
    }
    
    // Transform data to match frontend expectations
    const transformedUsers = users?.map(user => ({
      id: user.id,
      username: user.username,
      displayName: user.display_name || user.username,
      avatar: user.avatar_url,
      verified: user.verified || false,
      premium: user.premium_status === 'premium' || user.premium_status === 'vip'
    })) || [];
    
    return Response.json({ users: transformedUsers });
  } catch (error) {
    console.error('[Search API] Unexpected error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
