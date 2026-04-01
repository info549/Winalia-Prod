/**
 * Match Service
 * Backend logic for match operations using existing profile_statistics table
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export interface RecordMatchResultOptions {
  userId: string;
  matchesPlayed?: number;
  matchesWon?: number;
  matchesLost?: number;
  earnings?: number;
  experienceGained?: number;
  currentStreak?: number;
  bestStreak?: number;
}

/**
 * Record a match result in the profile_statistics table
 * This is the main function for recording match data in the current schema
 */
export async function recordMatchResult(options: RecordMatchResultOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Match Service] Recording match result:', options);
    
    const { data, error } = await supabase.rpc('record_match_result', {
      p_user_id: options.userId,
      p_matches_played: options.matchesPlayed || 1,
      p_matches_won: options.matchesWon || 0,
      p_matches_lost: options.matchesLost || 0,
      p_earnings: options.earnings || 0,
      p_experience_gained: options.experienceGained || 0,
      p_current_streak: options.currentStreak || 0,
      p_best_streak: options.bestStreak || 0,
    });
    
    if (error) {
      console.error('[Match Service] Error recording match result:', error);
      throw new Error(`Failed to record match result: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Match Service] Match result recorded successfully:', result);
    
    return {
      success: result.success,
      error: result.error,
    };
  } catch (error) {
    console.error('[Match Service] Unexpected error recording match result:', error);
    throw error;
  }
}

/**
 * Get user's match statistics for display
 * This uses the existing get_match_stats function
 */
export async function getUserMatchStats(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Match Service] Getting user match stats for:', userId);
    
    const { data, error } = await supabase.rpc('get_match_stats', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Match Service] Error getting match stats:', error);
      throw new Error(`Failed to get match stats: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Match Service] No stats found for user:', userId);
      return null;
    }
    
    const stats = data[0];
    console.log('[Match Service] User stats retrieved:', stats);
    
    return stats;
  } catch (error) {
    console.error('[Match Service] Unexpected error getting match stats:', error);
    throw error;
  }
}

/**
 * Get user's match history for display
 * This uses the existing get_match_history function
 */
export async function getUserMatchHistory(userId: string, limit = 10, cursor?: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Match Service] Getting user match history for:', userId);
    
    const { data, error } = await supabase.rpc('get_match_history', {
      p_user_id: userId,
      p_page_limit: limit,
      p_page_cursor: cursor || null,
    });
    
    if (error) {
      console.error('[Match Service] Error getting match history:', error);
      throw new Error(`Failed to get match history: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Match Service] No match history found for user:', userId);
      return {
        matches: [],
        pagination: { cursor: undefined, hasMore: false },
      };
    }
    
    const result = data[0];
    console.log('[Match Service] Match history retrieved:', result.matches.length, 'matches');
    
    return {
      matches: result.matches || [],
      pagination: result.pagination || { cursor: undefined, hasMore: false },
    };
  } catch (error) {
    console.error('[Match Service] Unexpected error getting match history:', error);
    throw error;
  }
}

/**
 * Create a simple match record (for testing or simple use cases)
 */
export async function createSimpleMatchRecord(userId: string, isWin: boolean, earnings = 0) {
  return recordMatchResult({
    userId,
    matchesPlayed: 1,
    matchesWon: isWin ? 1 : 0,
    matchesLost: isWin ? 0 : 1,
    earnings,
    experienceGained: isWin ? 100 : 25, // Base XP values
    currentStreak: isWin ? 1 : 0,
    bestStreak: isWin ? 1 : 0,
  });
}
