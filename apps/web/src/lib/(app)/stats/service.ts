/**
 * Stats Service
 * API functions for profile stats
 * Now uses real Supabase implementation
 */

import type { ProfileStats } from '@/types/stats';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

/**
 * Fetch stats for a user
 * Uses real database queries
 */
export async function getProfileStats(userId: string, cookieStore?: any): Promise<ProfileStats> {
  try {
    console.log('[Stats Service] Getting profile stats for user:', userId);
    console.log('[Stats Service] CookieStore provided:', !!cookieStore);
    
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      // Server-side with cookieStore
      supabase = createClient(cookieStore);
      console.log('[Stats Service] Using server-side client');
    } else {
      // Client-side without cookieStore
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
      console.log('[Stats Service] Using client-side browser client');
    }
    
    // Get profile stats
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('win_rate, total_matches, total_earnings, experience_points, level')
      .eq('id', userId)
      .maybeSingle();
    
    if (profileError) {
      console.error('[Stats Service] Profile error:', profileError);
      // Don't throw error, continue with default values
      console.log('[Stats Service] Continuing with default profile values');
    }
    
    console.log('[Stats Service] Profile data:', profile);
    console.log('[Stats Service] Profile exists:', !!profile);
    
    // Get detailed statistics from profile_statistics table
    const { data: statsData, error: statsError } = await supabase
      .from('profile_statistics')
      .select('*')
      .eq('user_id', userId)
      .order('stat_date', { ascending: false })
      .limit(30); // Get last 30 days of data
    
    console.log('[Stats Service] Stats data from profile_statistics:', statsData);
    console.log('[Stats Service] Stats error:', statsError);
    
    if (statsError) {
      console.error('[Stats Service] Stats error:', statsError);
      // Don't throw error, continue with profile data only
    }
    
    // Calculate aggregated stats from profile_statistics
    let totalWins = 0;
    let totalLosses = 0;
    let currentStreak = 0;
    let bestStreak = 0;
    let totalKills = 0;
    let recentPerformance: any[] = [];
    
    if (statsData && statsData.length > 0) {
      // Aggregate stats
      totalWins = statsData.reduce((sum, stat) => sum + stat.matches_won, 0);
      totalLosses = statsData.reduce((sum, stat) => sum + stat.matches_lost, 0);
      currentStreak = statsData[0]?.current_streak || 0;
      bestStreak = Math.max(...statsData.map(stat => stat.best_streak || 0));
      
      // Recent performance (last 10 entries)
      recentPerformance = statsData.slice(0, 10).map((stat, index) => ({
        match: `Day ${index + 1}`,
        result: stat.matches_won > stat.matches_lost ? 'Win' : 'Loss',
        kills: stat.matches_won > 0 ? stat.matches_won : 0, // Use wins as proxy for kills
        date: new Date(stat.stat_date).toLocaleDateString()
      }));
    }
    
    // Calculate derived stats
    const matchesPlayed = profile?.total_matches || (totalWins + totalLosses);
    const wins = totalWins || Math.floor(matchesPlayed * (profile?.win_rate || 0) / 100);
    const winRate = matchesPlayed > 0 ? (wins / matchesPlayed) * 100 : 0;
    const avgKills = matchesPlayed > 0 ? (totalKills / matchesPlayed) : 0;
    
    console.log('[Stats Service] Calculated values:', {
      profileData: profile,
      totalWins,
      totalLosses,
      matchesPlayed,
      wins,
      winRate,
      avgKills,
      currentStreak
    });
    
    const result = {
      overview: {
        matchesPlayed: matchesPlayed || 0,
        wins: wins || 0,
        winRate: Math.round(winRate * 10) / 10 || 0, // Round to 1 decimal
        avgKills: Math.round(avgKills * 10) / 10 || 0,
        totalKills: totalKills || 0,
        currentStreak: currentStreak || 0,
      },
      ranks: {
        current: getRankFromLevel(profile?.level || 1),
        peak: getRankFromLevel(profile?.level || 1), // Could be stored separately
        points: calculateRankPoints(profile?.experience_points || 0),
      },
      recentPerformance: recentPerformance.length > 0 ? recentPerformance : []
    };
    
    console.log('[Stats Service] Stats calculated:', result);
    return result;
  } catch (error) {
    console.error('[Stats Service] Error:', error);
    throw new Error(
      `Failed to fetch profile stats: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Update user statistics after a match
 * Called when a match completes
 */
export async function updateMatchStats(
  userId: string,
  matchResult: 'win' | 'loss',
  kills: number,
  earnings: number,
  experienceGained: number,
  cookieStore?: any
): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('[Stats Service] Updating match stats:', { userId, matchResult, kills });
    
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      supabase = createClient(cookieStore);
    } else {
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    // Get or create today's statistics record
    const { data: existingStats, error: fetchError } = await supabase
      .from('profile_statistics')
      .select('*')
      .eq('user_id', userId)
      .eq('stat_date', today)
      .single();
    
    if (fetchError && fetchError.code !== 'PGRST116') { // Not found error
      console.error('[Stats Service] Fetch stats error:', fetchError);
      return { success: false, error: fetchError.message };
    }
    
    const newMatchesPlayed = (existingStats?.matches_played || 0) + 1;
    const newMatchesWon = existingStats?.matches_won + (matchResult === 'win' ? 1 : 0);
    const newMatchesLost = existingStats?.matches_lost + (matchResult === 'loss' ? 1 : 0);
    const newEarnings = (existingStats?.earnings || 0) + earnings;
    const newExperienceGained = (existingStats?.experience_gained || 0) + experienceGained;
    
    // Calculate streaks
    let newCurrentStreak = matchResult === 'win' ? (existingStats?.current_streak || 0) + 1 : 0;
    let newBestStreak = Math.max(existingStats?.best_streak || 0, newCurrentStreak);
    
    if (existingStats) {
      // Update existing record
      const { error: updateError } = await supabase
        .from('profile_statistics')
        .update({
          matches_played: newMatchesPlayed,
          matches_won: newMatchesWon,
          matches_lost: newMatchesLost,
          earnings: newEarnings,
          experience_gained: newExperienceGained,
          current_streak: newCurrentStreak,
          best_streak: newBestStreak,
        })
        .eq('user_id', userId)
        .eq('stat_date', today);
      
      if (updateError) {
        console.error('[Stats Service] Update error:', updateError);
        return { success: false, error: updateError.message };
      }
    } else {
      // Create new record
      const { error: insertError } = await supabase
        .from('profile_statistics')
        .insert({
          user_id: userId,
          stat_date: today,
          matches_played: newMatchesPlayed,
          matches_won: newMatchesWon,
          matches_lost: newMatchesLost,
          earnings: newEarnings,
          experience_gained: newExperienceGained,
          current_streak: newCurrentStreak,
          best_streak: newBestStreak,
        });
      
      if (insertError) {
        console.error('[Stats Service] Insert error:', insertError);
        return { success: false, error: insertError.message };
      }
    }
    
    // Also update the main profile table with aggregated stats
    const totalMatches = newMatchesPlayed;
    const totalWins = newMatchesWon;
    const totalEarnings = newEarnings;
    const newWinRate = totalMatches > 0 ? (totalWins / totalMatches) * 100 : 0;
    
    const { error: profileUpdateError } = await supabase
      .from('profiles')
      .update({
        total_matches: totalMatches,
        win_rate: newWinRate,
        total_earnings: totalEarnings,
        experience_points: (existingStats?.experience_gained || 0) + experienceGained,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);
    
    if (profileUpdateError) {
      console.error('[Stats Service] Profile update error:', profileUpdateError);
      // Don't fail the operation, just log it
    }
    
    console.log('[Stats Service] Stats updated successfully');
    return { success: true };
  } catch (error) {
    console.error('[Stats Service] Update error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

// Helper functions
function getRankFromLevel(level: number): string {
  if (level >= 50) return 'Elite';
  if (level >= 40) return 'Diamond';
  if (level >= 30) return 'Platinum';
  if (level >= 20) return 'Gold';
  if (level >= 10) return 'Silver';
  return 'Bronze';
}

function calculateRankPoints(experiencePoints: number): number {
  // Simple calculation: 100 points per level + bonus XP
  const level = Math.floor(experiencePoints / 1000) + 1;
  return level * 100 + (experiencePoints % 1000);
}