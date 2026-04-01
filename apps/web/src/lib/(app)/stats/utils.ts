/**
 * Stats Utilities
 * Helper functions for stats management
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

/**
 * Reset all user statistics
 * Used when user uses a "Reset Stats" token
 */
export async function resetUserStats(userId: string): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('[Stats Utils] Resetting stats for user:', userId);
    
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    // Reset profile table stats
    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        total_matches: 0,
        win_rate: 0,
        total_earnings: 0,
        experience_points: 0,
        level: 1,
        rank_progress: 0,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);
    
    if (profileError) {
      console.error('[Stats Utils] Profile reset error:', profileError);
      return { success: false, error: profileError.message };
    }
    
    // Delete all profile_statistics records
    const { error: statsError } = await supabase
      .from('profile_statistics')
      .delete()
      .eq('user_id', userId);
    
    if (statsError) {
      console.error('[Stats Utils] Statistics delete error:', statsError);
      return { success: false, error: statsError.message };
    }
    
    console.log('[Stats Utils] Stats reset successfully');
    return { success: true };
  } catch (error) {
    console.error('[Stats Utils] Reset error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Get user's rank progression
 * Returns current rank, next rank, and progress percentage
 */
export async function getRankProgression(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: profile } = await supabase
      .from('profiles')
      .select('experience_points, level')
      .eq('id', userId)
      .single();
    
    if (!profile) {
      return null;
    }
    
    const currentLevel = profile.level || 1;
    const currentXP = profile.experience_points || 0;
    
    // Calculate XP needed for next level (1000 XP per level)
    const xpForNextLevel = currentLevel * 1000;
    const xpForCurrentLevel = (currentLevel - 1) * 1000;
    const xpProgress = currentXP - xpForCurrentLevel;
    const xpNeeded = xpForNextLevel - xpForCurrentLevel;
    const progressPercentage = (xpProgress / xpNeeded) * 100;
    
    return {
      currentLevel,
      currentXP,
      xpForNextLevel,
      xpProgress,
      xpNeeded,
      progressPercentage: Math.min(100, Math.max(0, progressPercentage)),
      currentRank: getRankFromLevel(currentLevel),
      nextRank: getRankFromLevel(currentLevel + 1),
    };
  } catch (error) {
    console.error('[Stats Utils] Rank progression error:', error);
    return null;
  }
}

/**
 * Get leaderboard stats for ranking
 */
export async function getLeaderboardStats(limit: number = 100) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data } = await supabase
      .from('profiles')
      .select(`
        id,
        username,
        display_name,
        avatar_url,
        total_matches,
        win_rate,
        total_earnings,
        experience_points,
        level
      `)
      .order('total_earnings', { ascending: false })
      .limit(limit);
    
    return data?.map((profile: any, index: number) => ({
      rank: index + 1,
      userId: profile.id,
      username: profile.username,
      displayName: profile.display_name,
      avatarUrl: profile.avatar_url,
      totalMatches: profile.total_matches || 0,
      winRate: profile.win_rate || 0,
      totalEarnings: profile.total_earnings || 0,
      level: profile.level || 1,
      rankName: getRankFromLevel(profile.level || 1),
    })) || [];
  } catch (error) {
    console.error('[Stats Utils] Leaderboard error:', error);
    return [];
  }
}

/**
 * Calculate user's global ranking
 */
export async function getUserGlobalRanking(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    // Get user's total earnings
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('total_earnings')
      .eq('id', userId)
      .single();
    
    if (!userProfile) {
      return null;
    }
    
    // Count how many users have more earnings
    const { count } = await supabase
      .from('profiles')
      .select('id', { count: 'exact', head: true })
      .gt('total_earnings', userProfile.total_earnings || 0);
    
    const rank = (count || 0) + 1;
    
    // Get total users for percentile
    const { count: totalUsers } = await supabase
      .from('profiles')
      .select('id', { count: 'exact', head: true });
    
    const percentile = totalUsers ? ((totalUsers - rank + 1) / totalUsers) * 100 : 0;
    
    return {
      rank,
      totalUsers: totalUsers || 0,
      percentile: Math.round(percentile * 10) / 10,
    };
  } catch (error) {
    console.error('[Stats Utils] Global ranking error:', error);
    return null;
  }
}

// Helper function
function getRankFromLevel(level: number): string {
  if (level >= 50) return 'Elite';
  if (level >= 40) return 'Diamond';
  if (level >= 30) return 'Platinum';
  if (level >= 20) return 'Gold';
  if (level >= 10) return 'Silver';
  return 'Bronze';
}
