'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { signupSchema } from '@/lib/validation/auth'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

async function logAuthEvent(
  supabase: any,
  userId: string | null,
  action: string,
  ip: string,
  userAgent: string,
  success: boolean,
  metadata: object = {},
  errorMessage: string | null = null
) {
  try {
    await supabase.rpc('log_auth_event', {
      p_user_id: userId,
      p_action: action,
      p_ip_address: ip,
      p_user_agent: userAgent,
      p_success: success,
      p_metadata: metadata,
      p_error_message: errorMessage,
    })
  } catch (e) {
    console.error('Failed to log auth event:', e)
  }
}

export async function signup(formData: FormData) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const headersList = await headers()
  const ip = headersList.get('x-forwarded-for') ?? '127.0.0.1'
  const userAgent = headersList.get('user-agent') ?? 'unknown'
  
  // 1. Validate input
  const rawData = {
    email: formData.get('email'),
    password: formData.get('password'),
    username: formData.get('username'),
    display_name: formData.get('display_name'),
    date_of_birth: formData.get('date_of_birth'),
  }
  
  const validation = signupSchema.safeParse(rawData)
  if (!validation.success) {
    const errors = validation.error.flatten().fieldErrors
    await logAuthEvent(supabase, null, 'signup', ip, userAgent, false, { validation_errors: errors }, 'Validation failed')
    return { error: 'Validation failed', details: errors }
  }
  
  const data = validation.data
  
  // 2. Check username uniqueness
  console.log('[Signup] Checking username:', data.username)
  const { data: existingUser, error: checkError } = await supabase
    .from('profiles')
    .select('username')
    .eq('username', data.username)
    .maybeSingle()
  
  if (checkError) {
    console.error('[Signup] Error checking username:', checkError)
  }
  
  if (existingUser) {
    await logAuthEvent(supabase, null, 'signup', ip, userAgent, false, { username: data.username }, 'Username taken')
    return { error: 'Username already taken' }
  }
  
  // 3. Create auth user
  console.log('[Signup] Creating auth user for:', data.email)
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: {
        username: data.username,
        display_name: data.display_name,
        date_of_birth: data.date_of_birth,
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/signup?step=2&verified=true`,
    },
  })
  
  if (authError) {
    console.error('[Signup] Auth error:', authError)
    await logAuthEvent(supabase, null, 'signup', ip, userAgent, false, {}, authError.message)
    return { error: authError.message }
  }
  
  console.log('[Signup] Auth success, user:', authData.user?.id)
  
  // Create profile/wallet/onboarding manually using admin client (bypasses RLS)
  console.log('[Signup] Creating profile manually...')
  const admin = createAdminClient()
  
  // Generate unique referral code
  const referralCode = `${data.username}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
  
  const { error: profileError } = await admin.from('profiles').insert({
    id: authData.user!.id,
    username: data.username,
    email: data.email,
    display_name: data.display_name,
    referral_code: referralCode,
  })
  
  if (profileError) {
    console.error('[Signup] Profile creation error:', profileError)
  } else {
    console.log('[Signup] Profile created successfully')
  }
  
  console.log('[Signup] Creating wallet...')
  const { error: walletError } = await admin.from('wallets').insert({
    user_id: authData.user!.id,
  })
  
  if (walletError) {
    console.error('[Signup] Wallet creation error:', walletError)
  } else {
    console.log('[Signup] Wallet created successfully')
  }
  
  console.log('[Signup] Creating onboarding progress...')
  const { error: onboardingError } = await admin.from('onboarding_progress').insert({
    user_id: authData.user!.id,
  })
  
  if (onboardingError) {
    console.error('[Signup] Onboarding creation error:', onboardingError)
  } else {
    console.log('[Signup] Onboarding created successfully')
  }
  
  // 4. Check if email confirmation required
  console.log('[Signup] Session present:', !!authData.session)
  if (!authData.session) {
    await logAuthEvent(supabase, authData.user?.id ?? null, 'signup', ip, userAgent, true, { requires_confirmation: true })
    return { 
      success: true, 
      requiresEmailConfirmation: true,
      message: 'Check your email to confirm your account' 
    }
  }
  
  // 5. Verify trigger succeeded (critical check)
  const { data: profile } = await supabase
    .from('profiles')
    .select('id, onboarding_completed')
    .eq('id', authData.user!.id)
    .maybeSingle()
  
  if (!profile) {
    // Trigger failed - attempt manual creation
    console.error('CRITICAL: Trigger failed for user', authData.user!.id)
    console.error('Auth metadata:', authData.user?.user_metadata)
    
    const { error: profileError } = await supabase.from('profiles').insert({
      id: authData.user!.id,
      username: data.username,
      email: data.email,
      display_name: data.display_name,
    })
    
    if (profileError) {
      console.error('Profile insert error:', profileError)
      console.error('Tried to insert:', {
        id: authData.user!.id,
        username: data.username,
        email: data.email,
        display_name: data.display_name,
      })
      const detailedError = `DB Error: ${profileError.message} (code: ${profileError.code})`
      await logAuthEvent(supabase, authData.user!.id, 'signup', ip, userAgent, false, { error: detailedError }, detailedError)
      return { error: detailedError }
    }
    
    // Create wallet manually
    await supabase.from('wallets').insert({ user_id: authData.user!.id })
    await logAuthEvent(supabase, authData.user!.id, 'signup', ip, userAgent, true, { fallback_creation: true })
  } else {
    await logAuthEvent(supabase, authData.user!.id, 'signup', ip, userAgent, true, { trigger_success: true })
  }
  
  // 6. Redirect based on onboarding state
  if (profile?.onboarding_completed) {
    redirect('/dashboard')
  } else {
    redirect('/onboarding/profile')
  }
}

// Save OAuth user profile data after step 1 of onboarding wizard
export async function saveOAuthProfile(formData: FormData) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const headersList = await headers()
  const ip = headersList.get('x-forwarded-for') ?? '127.0.0.1'
  const userAgent = headersList.get('user-agent') ?? 'unknown'
  
  // 1. Get current user (must be authenticated via OAuth)
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }
  
  // 2. Validate input
  const rawData = {
    username: formData.get('username'),
    display_name: formData.get('display_name'),
    date_of_birth: formData.get('date_of_birth'),
  }
  
  if (!rawData.username || !rawData.display_name || !rawData.date_of_birth) {
    return { error: 'Missing required fields' }
  }
  
  // 3. Check username uniqueness (exclude current user)
  const { data: existingUser } = await supabase
    .from('profiles')
    .select('username')
    .eq('username', rawData.username)
    .neq('id', user.id)
    .maybeSingle()
  
  if (existingUser) {
    return { error: 'Username already taken' }
  }
  
  // 4. Update profile using admin client (bypasses RLS)
  const admin = createAdminClient()
  
  const { error: updateError } = await admin.from('profiles').update({
    username: rawData.username,
    display_name: rawData.display_name,
    date_of_birth: rawData.date_of_birth,
    updated_at: new Date().toISOString(),
  }).eq('id', user.id)
  
  if (updateError) {
    console.error('[saveOAuthProfile] Update error:', updateError)
    return { error: updateError.message }
  }
  
  await logAuthEvent(supabase, user.id, 'oauth_profile_update', ip, userAgent, true, {
    username: rawData.username,
    display_name: rawData.display_name,
  })
  
  return { success: true }
}
