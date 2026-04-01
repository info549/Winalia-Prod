'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { redirect } from 'next/navigation';
import { headers, cookies } from 'next/headers';

export async function saveProfile(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  const headersList = await headers();
  const ip = headersList.get('x-forwarded-for') ?? '127.0.0.1';
  const userAgent = headersList.get('user-agent') ?? 'unknown';
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.error('[saveProfile] No authenticated user found');
    return { error: 'Not authenticated' };
  }
  
  console.log(`[saveProfile] User ${user.id} (${user.email}) saving profile from IP: ${ip}`);
  
  const username = formData.get('username') as string;
  const displayName = formData.get('display_name') as string;
  const dateOfBirth = formData.get('date_of_birth') as string;
  
  if (!username || !displayName || !dateOfBirth) {
    return { error: 'All fields are required' };
  }
  
  // Check if profile exists (created by OAuth trigger)
  const { data: existingProfile } = await supabase
    .from('profiles')
    .select('id, username')
    .eq('id', user.id)
    .maybeSingle();
  
  const admin = createAdminClient();
  
  if (existingProfile) {
    // Update existing profile
    const { error } = await admin.from('profiles').update({
      username,
      display_name: displayName,
      date_of_birth: dateOfBirth,
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    }).eq('id', user.id);
    
    if (error) {
      console.error(`[saveProfile] Update failed for user ${user.id}:`, error);
      return { error: error.message };
    }
    console.log(`[saveProfile] Profile updated for user ${user.id}`);
  } else {
    // Create new profile (for email signup)
    const referralCode = `${username}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    const { error: profileError } = await admin.from('profiles').insert({
      id: user.id,
      username,
      email: user.email!,
      display_name: displayName,
      date_of_birth: dateOfBirth,
      referral_code: referralCode,
      onboarding_completed: true,
    });
    
    if (profileError) {
      console.error(`[saveProfile] Insert failed for user ${user.id}:`, profileError);
      return { error: profileError.message };
    }
    console.log(`[saveProfile] Profile created for user ${user.id}`);
    
    // Create wallet
    await admin.from('wallets').insert({ user_id: user.id });
    
    // Create onboarding progress
    await admin.from('onboarding_progress').insert({ user_id: user.id });
  }
  
  return { success: true };
}

export async function skipToDashboard() {
  redirect('/dashboard');
}

export async function saveIdentity(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.error('[saveIdentity] No authenticated user found');
    return { error: 'Not authenticated' };
  }
  
  const avatarUrl = formData.get('avatar_url') as string;
  const country = formData.get('country') as string;
  
  console.log(`[saveIdentity] User ${user.id} saving identity data`);
  
  const admin = createAdminClient();
  
  const { error } = await admin.from('profiles').update({
    avatar_url: avatarUrl || null,
    country: country || null,
    updated_at: new Date().toISOString(),
  }).eq('id', user.id);
  
  if (error) {
    console.error(`[saveIdentity] Update failed for user ${user.id}:`, error);
    return { error: error.message };
  }
  
  console.log(`[saveIdentity] Identity updated for user ${user.id}`);
  return { success: true };
}

export async function saveGamingPreferences(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.error('[saveGamingPreferences] No authenticated user found');
    return { error: 'Not authenticated' };
  }
  
  const platform = formData.get('platform') as string;
  const region = formData.get('region') as string;
  
  console.log(`[saveGamingPreferences] User ${user.id} saving gaming preferences`);
  
  const admin = createAdminClient();
  
  const { error } = await admin.from('profiles').update({
    platform: platform || null,
    region: region || null,
    updated_at: new Date().toISOString(),
  }).eq('id', user.id);
  
  if (error) {
    console.error(`[saveGamingPreferences] Update failed for user ${user.id}:`, error);
    return { error: error.message };
  }
  
  console.log(`[saveGamingPreferences] Gaming preferences updated for user ${user.id}`);
  return { success: true };
}
