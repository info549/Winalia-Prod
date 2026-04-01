import { createClient } from '@/lib/supabase/client';
import type { UserProfile, UpdateProfilePayload } from '@/types/profile';

// Simple referral code generator
function generateReferralCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

interface FetchUserProfileOptions {
  userId: string;
}

export async function fetchUserProfile({ userId }: FetchUserProfileOptions): Promise<UserProfile> {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  
  if (error) {
    throw new Error(error?.message || 'Profile fetch error');
  }
  
  let profileData = data;
  
  if (!profileData) {
    // Profile doesn't exist, create it using auth user data
    const { data: authUser } = await supabase.auth.getUser();
    
    if (!authUser.user) {
      throw new Error('User not authenticated');
    }
    
    console.log('Creating profile for user:', authUser.user.email);
    
    // Generate username from email if not available
    const baseUsername = authUser.user.email?.split('@')[0] || 'user';
    const username = baseUsername + Math.floor(Math.random() * 10000);
    
    const { data: newUser, error: createError } = await supabase
      .from('profiles')
      .insert({
        user_id: userId,
        email: authUser.user.email || '',
        username: username,
        display_name: authUser.user.user_metadata?.display_name || 
                        authUser.user.user_metadata?.name ||
                        authUser.user.email?.split('@')[0] ||
                        username,
        referral_code: generateReferralCode(),
        onboarding_completed: false,
      })
      .select()
      .maybeSingle();
    
    if (createError) {
      console.error('Profile creation error:', createError);
      throw new Error('Failed to create profile: ' + (createError?.message || 'Unknown error'));
    }
    
    if (!newUser) {
      throw new Error('Profile creation returned no data');
    }
    
    console.log('Created profile:', newUser);
    profileData = newUser;
  } else {
    console.log('Found existing profile:', profileData);
  }
  
  // Fetch social links
  const { data: socialLinks } = await supabase
    .from('profile_socials')
    .select('*')
    .eq('user_id', userId);
  
  // Transform to UserProfile format (mapping new schema to old field names)
  const userProfile = {
    id: profileData.id,
    username: profileData.username,
    email: profileData.email,
    displayName: profileData.display_name,
    avatarUrl: profileData.avatar_url,
    bio: profileData.bio,
    country: profileData.country,
    platform: profileData.platform,
    region: profileData.region,
    dateOfBirth: profileData.date_of_birth,
    level: profileData.level,
    experiencePoints: profileData.experience_points,
    winRate: profileData.win_rate,
    totalMatches: profileData.total_matches,
    totalEarnings: profileData.total_earnings,
    rankProgress: profileData.rank_progress,
    referralCode: profileData.referral_code,
    onboardingCompleted: profileData.onboarding_completed,
    createdAt: profileData.created_at,
    updatedAt: profileData.updated_at,
    // Add old fields for backward compatibility
    countryFlag: profileData.country, // Map country to countryFlag
    epicUsername: profileData.epic_username || profileData.username, // Use epic_username or fallback to username
    socials: socialLinks?.map((link: any) => ({
      provider: link.platform,
      account: link.url.split('/').pop() || link.url,
      url: link.url,
      verified: link.verified,
    })) || [], // Map social links to expected format
    nameColor: profileData.name_color, // Map name_color from database
    decoration: profileData.decoration, // Map decoration from database
    joinedAt: profileData.created_at, // Map created_at to joinedAt
    location: profileData.region, // Map region to location
  };
  
  console.log('Returning user profile:', userProfile);
  return userProfile;
}

interface UpdateUserProfileOptions {
  userId: string;
  payload: UpdateProfilePayload;
}

export async function updateUserProfile({ 
  userId, 
  payload 
}: UpdateUserProfileOptions): Promise<UserProfile> {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('profiles')
    .update({
      display_name: payload.displayName,
      bio: payload.bio,
      avatar_url: payload.avatarUrl,
      country: payload.country,
      platform: payload.platform,
      region: payload.region,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select()
    .maybeSingle();
  
  if (error) {
    throw new Error(error?.message || 'Failed to update profile');
  }
  
  if (!data) {
    throw new Error('Profile not found after update');
  }
  
  return fetchUserProfile({ userId });
}

export async function updateUserAvatar({ 
  userId, 
  avatarUrl 
}: { 
  userId: string; 
  avatarUrl: string 
}): Promise<UserProfile> {
  return updateUserProfile({ userId, payload: { avatarUrl } });
}