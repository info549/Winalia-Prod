import { cache } from 'react';
import { revalidatePath } from 'next/cache';
import type { UserProfile, UserSocial } from '@/types/profile';

// Use the UserProfile type from the types file
export type Profile = UserProfile;

export type ProfileUpdateInput = {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  country?: string;
  platform?: string;
  region?: string;
};

// Get profile by ID - cached
export const getProfileById = cache(async (userId: string, supabase: any): Promise<Profile | null> => {
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) {
    console.error('[ProfileService] Fetch error:', error.message);
    return null;
  }
  
  if (!data) return null;
  
  return {
    id: data.id,
    username: data.username,
    email: data.email,
    displayName: data.display_name,
    avatarUrl: data.avatar_url,
    bio: data.bio,
    country: data.country,
    platform: data.platform,
    region: data.region,
    dateOfBirth: data.date_of_birth,
    level: data.level || 1,
    experiencePoints: data.experience_points || 0,
    winRate: data.win_rate || 0,
    totalMatches: data.total_matches || 0,
    totalEarnings: data.total_earnings || 0,
    rankProgress: data.rank_progress || 0,
    referralCode: data.referral_code,
    onboardingCompleted: data.onboarding_completed || false,
    nameColor: data.name_color,
    decoration: data.decoration,
    epicUsername: data.epic_username,
    // Add missing required properties for UserProfile
    countryFlag: data.country_flag || null,
    socials: [], // TODO: Fetch from social connections table
    joinedAt: data.created_at,
    location: data.country || undefined,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
});

// Get current user's profile
export async function getCurrentProfile(supabase: any): Promise<Profile | null> {
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    console.error('[ProfileService] Auth error:', authError?.message);
    return null;
  }
  
  return getProfileById(user.id, supabase);
}

// Update profile
export async function updateProfile(
  supabase: any,
  userId: string, 
  input: ProfileUpdateInput
): Promise<{ success: boolean; error?: string }> {
  
  // Check if user is updating their own profile
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== userId) {
    return { success: false, error: 'Unauthorized' };
  }
  
  const { error } = await supabase
    .from('profiles')
    .update({
      display_name: input.displayName,
      bio: input.bio,
      avatar_url: input.avatarUrl,
      country: input.country,
      platform: input.platform,
      region: input.region,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  
  if (error) {
    console.error('[ProfileService] Update error:', error.message);
    return { success: false, error: error.message };
  }
  
  revalidatePath('/profile');
  revalidatePath('/dashboard');
  
  return { success: true };
}

// Upload avatar - returns URL
export async function uploadAvatar(
  supabase: any,
  userId: string, 
  file: File
): Promise<{ success: boolean; url?: string; error?: string }> {
  
  // Check auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== userId) {
    return { success: false, error: 'Unauthorized' };
  }
  
  // Upload to Supabase Storage
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}-${Date.now()}.${fileExt}`;
  const filePath = `avatars/${fileName}`;
  
  const { error: uploadError } = await supabase
    .storage
    .from('public')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true,
    });
  
  if (uploadError) {
    console.error('[ProfileService] Upload error:', uploadError.message);
    return { success: false, error: uploadError.message };
  }
  
  // Get public URL
  const { data: { publicUrl } } = supabase
    .storage
    .from('public')
    .getPublicUrl(filePath);
  
  // Update profile with new avatar URL
  const { error: updateError } = await supabase
    .from('profiles')
    .update({
      avatar_url: publicUrl,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  
  if (updateError) {
    return { success: false, error: updateError.message };
  }
  
  revalidatePath('/profile');
  
  return { success: true, url: publicUrl };
}

// Delete avatar
export async function deleteAvatar(supabase: any, userId: string): Promise<{ success: boolean; error?: string }> {
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== userId) {
    return { success: false, error: 'Unauthorized' };
  }
  
  // Get current avatar URL to delete from storage
  const { data: profile } = await supabase
    .from('profiles')
    .select('avatar_url')
    .eq('id', userId)
    .single();
  
  if (profile?.avatar_url) {
    // Extract path from URL
    const url = new URL(profile.avatar_url);
    const pathMatch = url.pathname.match(/avatars\/.+/);
    if (pathMatch) {
      await supabase.storage.from('public').remove([pathMatch[0]]);
    }
  }
  
  // Clear avatar URL from profile
  const { error } = await supabase
    .from('profiles')
    .update({
      avatar_url: null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  
  if (error) {
    return { success: false, error: error.message };
  }
  
  revalidatePath('/profile');
  
  return { success: true };
}

// Get profile stats
export async function getProfileStats(supabase: any, userId: string): Promise<{
  winRate: number;
  totalMatches: number;
  totalEarnings: number;
  wins: number;
  losses: number;
  currentStreak: number;
  bestStreak: number;
} | null> {
  
  // Get from profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('win_rate, total_matches, total_earnings')
    .eq('id', userId)
    .single();
  
  if (!profile) return null;
  
  // Calculate wins/losses from matches
  const { data: matches } = await supabase
    .from('matches')
    .select('result')
    .eq('player_id', userId);
  
  const wins = matches?.filter((m: any) => m.result === 'win').length || 0;
  const losses = matches?.filter((m: any) => m.result === 'loss').length || 0;
  
  // Calculate streaks (simplified)
  let currentStreak = 0;
  let bestStreak = 0;
  
  if (matches && matches.length > 0) {
    // Sort by date descending
    const sortedMatches = [...matches].reverse();
    
    // Current streak
    for (const match of sortedMatches) {
      if ((match as any).result === 'win') currentStreak++;
      else break;
    }
    
    // Best streak (simplified)
    let tempStreak = 0;
    for (const match of sortedMatches) {
      if ((match as any).result === 'win') {
        tempStreak++;
        bestStreak = Math.max(bestStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    }
  }
  
  return {
    winRate: profile.win_rate || 0,
    totalMatches: profile.total_matches || 0,
    totalEarnings: profile.total_earnings || 0,
    wins,
    losses,
    currentStreak,
    bestStreak,
  };
}

// BRUTAL HONESTY: These require additional tables not confirmed to exist
export async function getProfileMatchHistory(supabase: any, userId: string, limit = 20): Promise<{
  id: string;
  type: string;
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
}[]> {
  
  const { data, error } = await supabase
    .from('matches')
    .select('id, type, opponent_name, result, reward, created_at')
    .eq('player_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('[ProfileService] Match history error:', error.message);
    return [];
  }
  
  return data?.map((m: any) => ({
    id: m.id,
    type: m.type,
    opponent: m.opponent_name,
    result: m.result,
    reward: m.reward,
    date: new Date(m.created_at).toLocaleDateString(),
  })) || [];
}
