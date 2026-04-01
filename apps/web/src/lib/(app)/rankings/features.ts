import { createServerClient } from '@/lib/supabase/server-helper';
import type { RankingsFilters, RankedPlayer, CashPlayer, CashTeam } from './types';

/**
 * Get friend-only rankings
 */
export async function getFriendRankings(
  userId: string,
  filters: Partial<RankingsFilters> = {}
): Promise<{ data: any; error: string | null }> {
  try {
    const supabase = await createServerClient();
    
    // Get user's friends
    const { data: friendships } = await supabase
      .from('friendships')
      .select('friend_id')
      .eq('user_id', userId)
      .eq('status', 'accepted');
    
    const friendIds = friendships?.map(f => f.friend_id) || [];
    friendIds.push(userId); // Include user themselves
    
    const {
      matchType = 'ranked',
      leaderboardView = 'players',
      limit = 20,
      offset = 0,
    } = filters;

    if (matchType === 'ranked') {
      const { data: rankedData, count } = await supabase
        .from('player_rankings')
        .select(`
          *,
          profiles!player_rankings_user_id_fkey (
            avatar_url,
            username,
            country_flag,
            country
          )
        `, { count: 'exact' })
        .in('user_id', friendIds)
        .order('points', { ascending: false })
        .range(offset, offset + limit - 1);

      return { data: rankedData, error: null };
    } else {
      // Cash mode
      const { data: cashData, count } = await supabase
        .from('cash_players')
        .select(`
          *,
          profiles!cash_players_user_id_fkey (
            avatar_url,
            username,
            country_flag,
            country
          )
        `, { count: 'exact' })
        .in('user_id', friendIds)
        .order('earnings', { ascending: false })
        .range(offset, offset + limit - 1);

      return { data: cashData, error: null };
    }
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch friend rankings',
    };
  }
}

/**
 * Get regional rankings
 */
export async function getRegionalRankings(
  country: string,
  filters: Partial<RankingsFilters> = {}
): Promise<{ data: any; error: string | null }> {
  try {
    const supabase = await createServerClient();
    
    const {
      matchType = 'ranked',
      leaderboardView = 'players',
      division = 'All Divisions',
      search = '',
      limit = 20,
      offset = 0,
    } = filters;

    if (matchType === 'ranked') {
      let query = supabase
        .from('player_rankings')
        .select(`
          *,
          profiles!player_rankings_user_id_fkey (
            avatar_url,
            username,
            country_flag,
            country
          )
        `, { count: 'exact' })
        .eq('profiles.country', country);
      
      if (search) {
        query = query.ilike('username', `%${search}%`);
      }
      if (division !== 'All Divisions') {
        query = query.eq('division', division);
      }
      
      const { data: rankedData, count } = await query
        .order('points', { ascending: false })
        .range(offset, offset + limit - 1);

      return { data: rankedData, error: null };
    } else {
      // Cash mode
      let query = supabase
        .from('cash_players')
        .select(`
          *,
          profiles!cash_players_user_id_fkey (
            avatar_url,
            username,
            country_flag,
            country
          )
        `, { count: 'exact' })
        .eq('profiles.country', country);
      
      if (search) {
        query = query.ilike('username', `%${search}%`);
      }
      if (division !== 'All Divisions') {
        query = query.eq('division', division);
      }
      
      const { data: cashData, count } = await query
        .order('earnings', { ascending: false })
        .range(offset, offset + limit - 1);

      return { data: cashData, error: null };
    }
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch regional rankings',
    };
  }
}

/**
 * Get weekly/monthly rankings
 */
export async function getPeriodRankings(
  period: 'weekly' | 'monthly',
  filters: Partial<RankingsFilters> = {}
): Promise<{ data: any; error: string | null }> {
  try {
    const supabase = await createServerClient();
    
    const now = new Date();
    let startDate: Date;
    
    if (period === 'weekly') {
      startDate = new Date(now.setDate(now.getDate() - 7));
    } else {
      startDate = new Date(now.setMonth(now.getMonth() - 1));
    }
    
    const {
      matchType = 'ranked',
      leaderboardView = 'players',
      division = 'All Divisions',
      search = '',
      limit = 20,
      offset = 0,
    } = filters;

    if (matchType === 'ranked') {
      let query = supabase
        .from('player_rankings')
        .select(`
          *,
          profiles!player_rankings_user_id_fkey (
            avatar_url,
            username,
            country_flag,
            country
          )
        `, { count: 'exact' })
        .gte('updated_at', startDate.toISOString());
      
      if (search) {
        query = query.ilike('username', `%${search}%`);
      }
      if (division !== 'All Divisions') {
        query = query.eq('division', division);
      }
      
      const { data: rankedData, count } = await query
        .order('points', { ascending: false })
        .range(offset, offset + limit - 1);

      return { data: rankedData, error: null };
    } else {
      // Cash mode
      let query = supabase
        .from('cash_players')
        .select(`
          *,
          profiles!cash_players_user_id_fkey (
            avatar_url,
            username,
            country_flag,
            country
          )
        `, { count: 'exact' })
        .gte('updated_at', startDate.toISOString());
      
      if (search) {
        query = query.ilike('username', `%${search}%`);
      }
      if (division !== 'All Divisions') {
        query = query.eq('division', division);
      }
      
      const { data: cashData, count } = await query
        .order('earnings', { ascending: false })
        .range(offset, offset + limit - 1);

      return { data: cashData, error: null };
    }
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch period rankings',
    };
  }
}

/**
 * Get top players by specific metric
 */
export async function getTopPlayers(
  metric: 'wins' | 'winRate' | 'kills' | 'earnings',
  limit: number = 10
): Promise<{ data: any; error: string | null }> {
  try {
    const supabase = await createServerClient();
    
    const orderByField = metric === 'winRate' ? 'win_rate' : metric;
    
    const { data } = await supabase
      .from('player_rankings')
      .select(`
        *,
        profiles!player_rankings_user_id_fkey (
          avatar_url,
          username,
          country_flag,
          country
        )
      `)
      .order(orderByField, { ascending: false })
      .limit(limit);

    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch top players',
    };
  }
}
