import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')
  const errorDescription = searchParams.get('error_description')
  const type = searchParams.get('type') // 'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change'
  
  // User cancelled or provider error
  if (error) {
    console.error('OAuth error:', error, errorDescription)
    return NextResponse.redirect(
      `${origin}/login?error=oauth_failed&reason=${encodeURIComponent(errorDescription || 'unknown')}`
    )
  }
  
  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=no_code`)
  }
  
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  
  const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
  
  if (exchangeError) {
    console.error('Session exchange failed:', exchangeError)
    return NextResponse.redirect(`${origin}/login?error=session_failed`)
  }
  
  // Ensure session cookies are set
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    console.error('No session after exchange')
    return NextResponse.redirect(`${origin}/login?error=no_session`)
  }
  
  // Detect if this is OAuth (has provider) or email verification
  const provider = data.user?.app_metadata?.provider
  const isOAuth = !!provider
  
  // Check for existing profile
  const { data: existingProfile } = await supabase
    .from('profiles')
    .select('id, onboarding_completed')
    .eq('id', data.user!.id)
    .maybeSingle()
  
  if (!existingProfile) {
    // Generate unique referral code
    const baseUsername = data.user!.user_metadata?.username || 
                        data.user!.email?.split('@')[0] || 
                        'user'
    const referralCode = `${baseUsername}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    
    // Trigger failed - create profile manually
    const { error: createError } = await supabase.from('profiles').insert({
      id: data.user!.id,
      username: data.user!.user_metadata?.username || 
                data.user!.email?.split('@')[0] || 
                'user_' + Date.now(),
      email: data.user!.email!,
      display_name: data.user!.user_metadata?.full_name || 
                   data.user!.user_metadata?.name,
      avatar_url: data.user!.user_metadata?.avatar_url,
      referral_code: referralCode,
    })
    
    if (createError) {
      console.error('Failed to create OAuth profile:', createError)
    }
    
    // Create wallet
    await supabase.from('wallets').insert({ user_id: data.user!.id })
    
    // Initialize onboarding progress
    await supabase.from('onboarding_progress').insert({ user_id: data.user!.id })
    
    // New user from OAuth - start at step 1
    if (isOAuth) {
      return NextResponse.redirect(`${origin}/onboarding/profile`)
    }
    
    // New user from email verification or magic link - redirect to onboarding
    return NextResponse.redirect(`${origin}/onboarding/profile`)
  }
  
  // Existing user - different behavior for OAuth vs Magic Link
  if (isOAuth) {
    // OAuth: redirect directly to dashboard
    return NextResponse.redirect(`${origin}/dashboard`)
  } else {
    // Magic Link: redirect to close page to signal original tab
    return NextResponse.redirect(`${origin}/auth/close`)
  }
}
