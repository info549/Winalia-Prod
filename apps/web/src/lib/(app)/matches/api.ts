import type { MatchRecord, MatchStatsSummary, MatchHistoryResponse } from '@/types/matches';

/**
 * Fetch match history with pagination
 * @param userId - User ID to fetch matches for
 * @param cursor - Pagination cursor (match ID to start from)
 * @param limit - Number of matches to fetch per page
 */
export async function fetchMatchHistory({
  userId,
  cursor,
  limit = 5,
}: {
  userId: string;
  cursor?: string;
  limit?: number;
}): Promise<MatchHistoryResponse> {
  try {
    // Handle client-side vs server-side
    let supabase;
    
    if (typeof window === 'undefined') {
      // Server-side
      const { createClient } = await import('@/lib/supabase/server');
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      supabase = createClient(cookieStore);
    } else {
      // Client-side
      const { createClient } = await import('@/lib/supabase/client');
      supabase = createClient();
    }
    
    console.log('[Matches API] Fetching match history for user:', userId, 'limit:', limit, 'cursor:', cursor);
    
    // Call the Supabase RPC function
    const { data, error } = await supabase.rpc('get_match_history', {
      p_user_id: userId,
      p_page_limit: limit,
      p_page_cursor: cursor || null,
    });
    
    if (error) {
      console.error('[Matches API] Error fetching match history:', error);
      throw new Error(`Failed to fetch match history: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Matches API] No matches found for user:', userId);
      return {
        matches: [],
        pagination: {
          cursor: undefined,
          hasMore: false,
        },
      };
    }
    
    // Parse the results
    const result = data[0];
    const matches = result.matches || [];
    const pagination = result.pagination || { cursor: undefined, hasMore: false };
    
    console.log('[Matches API] Successfully fetched matches:', matches.length, 'hasMore:', pagination.hasMore);
    
    return {
      matches,
      pagination,
    };
  } catch (error) {
    console.error('[Matches API] Unexpected error:', error);
    throw error;
  }
}

/**
 * Fetch match statistics summary
 * @param userId - User ID to fetch stats for
 */
export async function fetchMatchStats({
  userId,
}: {
  userId: string;
}): Promise<MatchStatsSummary> {
  try {
    // Handle client-side vs server-side
    let supabase;
    
    if (typeof window === 'undefined') {
      // Server-side
      const { createClient } = await import('@/lib/supabase/server');
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      supabase = createClient(cookieStore);
    } else {
      // Client-side
      const { createClient } = await import('@/lib/supabase/client');
      supabase = createClient();
    }
    
    console.log('[Matches API] Fetching match stats for user:', userId);
    
    // Call the Supabase RPC function
    const { data, error } = await supabase.rpc('get_match_stats', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Matches API] Error fetching match stats:', error);
      throw new Error(`Failed to fetch match stats: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Matches API] No stats found for user:', userId);
      return {
        totalMatches: 0,
        wins: 0,
        winRate: 0,
        thisWeek: 0,
        totalEarnings: 0,
        avgDuration: 'N/A',
      };
    }
    
    const stats = data[0];
    console.log('[Matches API] Successfully fetched stats:', stats);
    
    return {
      totalMatches: stats.total_matches || 0,
      wins: stats.wins || 0,
      winRate: Number(stats.win_rate) || 0,
      thisWeek: stats.this_week || 0,
      totalEarnings: Number(stats.total_earnings) || 0,
      avgDuration: stats.avg_duration || 'N/A',
    };
  } catch (error) {
    console.error('[Matches API] Unexpected error:', error);
    throw error;
  }
}
