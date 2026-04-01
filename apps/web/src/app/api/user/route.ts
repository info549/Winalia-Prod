import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

// GET /api/user - Returns current user context
export async function GET() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    )
  }
  
  // Get user profile with context
  const { data: profile } = await supabase
    .from('profiles')
    .select('username, display_name, onboarding_completed, level, experience_points')
    .eq('id', user.id)
    .maybeSingle()
  
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
    },
    profile: profile || null,
    session: {
      provider: user.app_metadata?.provider || 'email',
      last_sign_in: user.last_sign_in_at,
    }
  })
}

// POST /api/user/activity - Log user activity with context
export async function POST(request: Request) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    )
  }
  
  const body = await request.json()
  const { action, metadata = {} } = body
  
  // Log activity with user context
  console.log(`[UserActivity] User ${user.id} - Action: ${action}`, {
    ...metadata,
    user_id: user.id,
    timestamp: new Date().toISOString(),
  })
  
  // Could also save to an activity log table
  // await supabase.from('user_activity_log').insert({
  //   user_id: user.id,
  //   action,
  //   metadata,
  // })
  
  return NextResponse.json({ success: true })
}
