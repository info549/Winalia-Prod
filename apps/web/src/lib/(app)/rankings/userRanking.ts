import { createServerClient } from '@/lib/supabase/server-helper';
import { getDivisionByPoints, calculateRankChange } from './calculations';
import type { RankedPlayer } from './types';

export type UserRanking = {
  rank: number | null;
  division: string;
  points: number;
  trend: 'up' | 'down' | 'same';
  change: number;
  wins: number;
  losses: number;
  winRate: number;
  username: string;
  avatar: string;
};

/**
 * Get user's current ranking data
 */
export async function getUserRanking(userId: string): Promise<{ data: UserRanking | null; error: string | null }> {
  try {
    const supabase = await createServerClient();
    
    // Get user's ranking from player_rankings table
    const { data: rankingData, error } = await supabase
      .from('player_rankings')
      .select(`
        *,
        profiles!player_rankings_user_id_fkey (
          avatar_url,
          username
        )
      `)
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
      console.error('[UserRanking] Error fetching user ranking:', error);
      return { data: null, error: error.message };
    }

    if (!rankingData) {
      // User hasn't played any ranked matches yet
      return { 
        data: {
          rank: null,
          division: 'Bronze',
          points: 0,
          trend: 'same',
          change: 0,
          wins: 0,
          losses: 0,
          winRate: 0,
          username: 'New Player',
          avatar: '/Avatars/Default/Avatar1.png',
        }, 
        error: null 
      };
    }

    // Auto-calculate division based on points
    const calculatedDivision = getDivisionByPoints(rankingData.points || 0);
    const profile = rankingData.profiles || {};

    const userRanking: UserRanking = {
      rank: rankingData.rank || null,
      division: rankingData.division || calculatedDivision,
      points: rankingData.points || 0,
      trend: rankingData.trend || 'same',
      change: rankingData.change || 0,
      wins: rankingData.wins || 0,
      losses: rankingData.losses || 0,
      winRate: rankingData.win_rate || Math.round((rankingData.wins / (rankingData.wins + rankingData.losses)) * 100) || 0,
      username: profile.username || 'Unknown',
      avatar: profile.avatar_url || '/Avatars/Default/Avatar1.png',
    };

    return { data: userRanking, error: null };
  } catch (error) {
    console.error('[UserRanking] Unexpected error:', error);
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch user ranking',
    };
  }
}

/**
 * Get user's weekly ranking change
 */
export async function getUserWeeklyChange(userId: string): Promise<{ change: number; trend: 'up' | 'down' | 'same' }> {
  try {
    const supabase = await createServerClient();
    
    // Get current ranking
    const { data: current } = await supabase
      .from('player_rankings')
      .select('rank')
      .eq('user_id', userId)
      .single();

    if (!current) {
      return { change: 0, trend: 'same' };
    }

    // Get ranking from 7 days ago
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    
    // This would require historical data - for now, calculate based on recent performance
    const { data: recentMatches } = await supabase
      .from('match_results')
      .select('placement')
      .eq('user_id', userId)
      .gte('created_at', weekAgo.toISOString())
      .order('created_at', { ascending: false })
      .limit(10);

    if (!recentMatches || recentMatches.length === 0) {
      return { change: 0, trend: 'same' };
    }

    // Calculate performance score
    const avgPlacement = recentMatches.reduce((sum, m) => sum + m.placement, 0) / recentMatches.length;
    const performanceScore = Math.max(0, 100 - avgPlacement * 10);
    
    // Estimate rank change based on performance
    const estimatedChange = avgPlacement <= 3 ? Math.floor(performanceScore / 10) : 0;
    const trend = estimatedChange > 0 ? 'up' : estimatedChange < 0 ? 'down' : 'same';

    return { change: Math.abs(estimatedChange), trend };
  } catch (error) {
    console.error('[UserRanking] Error calculating weekly change:', error);
    return { change: 0, trend: 'same' };
  }
}

/**
 * Get user's ranking position in friends list
 */
export async function getUserFriendsRanking(userId: string): Promise<{ 
  userRank: number;
  totalFriends: number;
  percentile: number;
}> {
  try {
    const supabase = await createServerClient();
    
    // Get user's friends
    const { data: friendships } = await supabase
      .from('friendships')
      .select('friend_id')
      .eq('user_id', userId)
      .eq('status', 'accepted');
    
    const friendIds = friendships?.map(f => f.friend_id) || [];
    friendIds.push(userId); // Include user
    
    if (friendIds.length <= 1) {
      return { userRank: 1, totalFriends: 1, percentile: 100 };
    }

    // Get rankings for user and friends
    const { data: rankings } = await supabase
      .from('player_rankings')
      .select('user_id, points')
      .in('user_id', friendIds)
      .order('points', { ascending: false });

    if (!rankings || rankings.length === 0) {
      return { userRank: 1, totalFriends: friendIds.length, percentile: 100 };
    }

    // Find user's position
    const userRanking = rankings.findIndex(r => r.user_id === userId) + 1;
    const percentile = Math.round(((friendIds.length - userRanking) / (friendIds.length - 1)) * 100);

    return {
      userRank: userRanking,
      totalFriends: friendIds.length,
      percentile
    };
  } catch (error) {
    console.error('[UserRanking] Error calculating friends ranking:', error);
    return { userRank: 1, totalFriends: 1, percentile: 100 };
  }
}
