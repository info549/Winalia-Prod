import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    console.log('[Test API] Testing stats service...');
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    console.log('[Test API] User ID:', user.id);
    
    // Test profile query
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('win_rate, total_matches, total_earnings, experience_points, level')
      .eq('id', user.id)
      .maybeSingle();
    
    console.log('[Test API] Profile result:', { profile, profileError });
    
    // Test stats query
    const { data: statsData, error: statsError } = await supabase
      .from('profile_statistics')
      .select('*')
      .eq('user_id', user.id)
      .limit(5);
    
    console.log('[Test API] Stats result:', { statsData, statsError });
    
    return NextResponse.json({
      success: true,
      userId: user.id,
      profile: profile,
      profileError: profileError?.message,
      statsData: statsData,
      statsError: statsError?.message,
      message: 'Test completed - check console for details'
    });
  } catch (error) {
    console.error('[Test API] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
