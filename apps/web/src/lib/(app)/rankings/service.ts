import { createServerClient } from '@/lib/supabase/server-helper';
import { getDivisionBadgeSrc } from './utils';
import { getSeasonDates } from './timeFiltering';
import { getDivisionByPoints, calculateRankChange } from './calculations';
import { rankingsCache } from './cache';
import type {
  RankedPlayer,
  CashPlayer,
  CashTeam,
  StatCard,
  RankingsData,
  RankingsFilters,
  RankingsResponse,
} from './types';

/**
 * Fetch rankings data from Supabase
 */
export async function getRankings(filters: Partial<RankingsFilters> = {}): Promise<RankingsResponse> {
  try {
    // Check cache first
    const cacheKey = rankingsCache.generateKey(filters);
    const cached = rankingsCache.get<RankingsResponse>(cacheKey);
    
    if (cached) {
      console.log('[RankingsService] Cache hit for:', cacheKey);
      return cached;
    }
    
    console.log('[RankingsService] Cache miss, fetching from DB');
    
    const supabase = await createServerClient();
    
    const {
      matchType = 'ranked',
      leaderboardView = 'players',
      timeRange = 'This Season',
      division = 'All Divisions',
      search = '',
      limit = 20,
      offset = 0,
    } = filters;

    // Get date range for time-based filtering
    const { start, end } = await getSeasonDates(timeRange);

    // Fetch ranked players with profile data
    let rankedQuery = supabase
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
      .gte('updated_at', start.toISOString())
      .lte('updated_at', end.toISOString());
    
    if (search) {
      rankedQuery = rankedQuery.ilike('username', `%${search}%`);
    }
    if (division !== 'All Divisions') {
      rankedQuery = rankedQuery.eq('division', division);
    }
    
    const { data: rankedData, error: rankedError, count: rankedCount } = await rankedQuery
      .order('points', { ascending: false })
      .range(offset, offset + limit - 1);

    if (rankedError) {
      console.error('[RankingsService] Ranked players error:', rankedError);
    }

    // Fetch cash players with profile data
    let cashQuery = supabase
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
      .gte('updated_at', start.toISOString())
      .lte('updated_at', end.toISOString());
    
    if (search) {
      cashQuery = cashQuery.ilike('username', `%${search}%`);
    }
    if (division !== 'All Divisions') {
      cashQuery = cashQuery.eq('division', division);
    }
    
    const { data: cashData, error: cashError, count: cashCount } = await cashQuery
      .order('earnings', { ascending: false })
      .range(offset, offset + limit - 1);

    if (cashError) {
      console.error('[RankingsService] Cash players error:', cashError);
    }

    // Fetch cash teams with time filter
    let teamsQuery = supabase
      .from('team_rankings')
      .select('*', { count: 'exact' })
      .gte('updated_at', start.toISOString())
      .lte('updated_at', end.toISOString());
    
    if (search) {
      teamsQuery = teamsQuery.or(`name.ilike.%${search}%,tag.ilike.%${search}%`);
    }
    
    const { data: teamsData, error: teamsError, count: teamsCount } = await teamsQuery
      .order('earnings', { ascending: false })
      .range(offset, offset + limit - 1);

    if (teamsError) {
      console.error('[RankingsService] Cash teams error:', teamsError);
    }

    // Transform data with improved calculations and profile data
    const rankedPlayers: RankedPlayer[] = (rankedData || []).map((p: any, index: number) => {
      // Auto-calculate division based on points
      const calculatedDivision = getDivisionByPoints(p.points || 0);
      const profile = p.profiles || {};
      
      return {
        rank: offset + index + 1,
        username: p.username || profile.username || 'Unknown',
        points: p.points || 0,
        wins: p.wins || 0,
        losses: p.losses || 0,
        winRate: p.win_rate || Math.round((p.wins / (p.wins + p.losses)) * 100) || 0,
        trend: p.trend || 'same',
        change: p.change || 0,
        avatar: profile.avatar_url || '/Avatars/Default/Avatar1.png',
        division: p.division || calculatedDivision,
        countryFlag: profile.country_flag,
        country: profile.country,
        isPremium: p.is_premium || false,
      };
    });

    const cashPlayers: CashPlayer[] = (cashData || []).map((p: any, index: number) => {
      const calculatedDivision = getDivisionByPoints(p.points || 0);
      const profile = p.profiles || {};
      
      return {
        rank: offset + index + 1,
        username: p.username || profile.username || 'Unknown',
        earnings: p.earnings || 0,
        wins: p.wins || 0,
        losses: p.losses || 0,
        winRate: p.win_rate || Math.round((p.wins / (p.wins + p.losses)) * 100) || 0,
        trend: p.trend || 'same',
        change: p.change || 0,
        avatar: profile.avatar_url || '/Avatars/Default/Avatar1.png',
        division: p.division || calculatedDivision,
        countryFlag: profile.country_flag,
        country: profile.country,
        game: p.game,
        isPremium: p.is_premium || false,
      };
    });

    const cashTeams: CashTeam[] = (teamsData || []).map((t: any, index: number) => ({
      rank: offset + index + 1,
      name: t.name || 'Unknown Team',
      tag: t.tag || 'TAG',
      earnings: t.earnings || 0,
      winRate: t.win_rate || 0,
      matches: t.matches || 0,
      members: t.members || 1,
      logo: t.logo,
    }));

    // Calculate stats
    const rankedStats: StatCard[] = [
      { label: 'Season Prize Pool', value: '3,000', iconName: 'Trophy', gradient: 'from-amber-500 to-amber-600' },
      { label: 'Active Players', value: String(rankedCount || 0), iconName: 'Users', gradient: 'from-purple-500 to-purple-600' },
      { label: 'Matches Today', value: '0', iconName: 'Target', gradient: 'from-emerald-500 to-emerald-600' },
      { label: 'Days Remaining', value: '30', iconName: 'Calendar', gradient: 'from-blue-500 to-blue-600' },
    ];

    const cashStats: StatCard[] = [
      { label: 'Prizes Awarded', value: '$0', iconName: 'Trophy', gradient: 'from-amber-500 to-amber-600' },
      { label: 'Match Players', value: String(cashCount || 0), iconName: 'Users', gradient: 'from-purple-500 to-purple-600' },
      { label: 'Registered Players', value: String(cashCount || 0), iconName: 'Target', gradient: 'from-emerald-500 to-emerald-600' },
      { label: 'Matches Today', value: '0', iconName: 'Calendar', gradient: 'from-blue-500 to-blue-600' },
    ];

    const hasMore = matchType === 'ranked' 
      ? offset + limit < (rankedCount || 0)
      : leaderboardView === 'teams'
        ? offset + limit < (teamsCount || 0)
        : offset + limit < (cashCount || 0);

    const result = {
      data: {
        rankedPlayers,
        cashPlayers,
        cashTeams,
        rankedStats,
        cashStats,
        totalCount: matchType === 'ranked' ? (rankedCount || 0) : leaderboardView === 'teams' ? (teamsCount || 0) : (cashCount || 0),
        hasMore,
      },
      error: null,
    };

    // Store in cache (5 minutes TTL)
    rankingsCache.set(cacheKey, result, 5 * 60 * 1000);
    
    return result;
  } catch (error) {
    console.error('[RankingsService] Error:', error);
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch rankings',
    };
  }
}

// Helper function to get stats only (faster query for stats cards)
export async function getRankingsStats(matchType: 'ranked' | 'cash' = 'ranked'): Promise<{ stats: StatCard[] | null; error: string | null }> {
  try {
    const supabase = await createServerClient();
    
    // Get current season
    const { data: currentSeason } = await supabase
      .from('seasons')
      .select('*')
      .eq('is_current', true)
      .single();

    const seasonStart = currentSeason?.start_date || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const seasonEnd = currentSeason?.end_date || new Date();

    if (matchType === 'ranked') {
      // Get ranked stats
      const [
        { count: activePlayersCount },
        { count: matchesTodayCount },
        { data: seasonData },
        { data: prizePoolData }
      ] = await Promise.all([
        // Active players this season
        supabase
          .from('player_rankings')
          .select('user_id', { count: 'exact', head: true })
          .gte('created_at', seasonStart.toISOString()),
        
        // Matches today
        supabase
          .from('matches')
          .select('id', { count: 'exact', head: true })
          .gte('created_at', new Date(new Date().setHours(0,0,0,0)).toISOString())
          .eq('type', 'ranked'),
        
        // Season duration
        supabase
          .from('seasons')
          .select('start_date, end_date')
          .eq('is_current', true)
          .single(),
        
        // Prize pool from tournaments
        supabase
          .from('tournaments')
          .select('prize_pool')
          .eq('season_id', currentSeason?.id)
      ]);

      const totalPrizePool = prizePoolData?.reduce((sum, t) => sum + (t.prize_pool || 0), 0) || 0;
      const daysRemaining = Math.ceil((seasonEnd.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

      const stats: StatCard[] = [
        { 
          label: 'Season Prize Pool', 
          value: `$${totalPrizePool.toLocaleString()}`, 
          iconName: 'Trophy', 
          gradient: 'from-amber-500 to-amber-600' 
        },
        { 
          label: 'Active Players', 
          value: String(activePlayersCount || 0), 
          iconName: 'Users', 
          gradient: 'from-purple-500 to-purple-600' 
        },
        { 
          label: 'Matches Today', 
          value: String(matchesTodayCount || 0), 
          iconName: 'Target', 
          gradient: 'from-emerald-500 to-emerald-600' 
        },
        { 
          label: 'Days Remaining', 
          value: String(Math.max(0, daysRemaining)), 
          iconName: 'Calendar', 
          gradient: 'from-blue-500 to-blue-600' 
        },
      ];

      return { stats, error: null };
    } else {
      // Get cash match stats
      const [
        { count: cashPlayersCount },
        { count: cashMatchesTodayCount },
        { data: totalPrizesData }
      ] = await Promise.all([
        // Cash match players
        supabase
          .from('cash_players')
          .select('user_id', { count: 'exact', head: true }),
        
        // Cash matches today
        supabase
          .from('matches')
          .select('id', { count: 'exact', head: true })
          .gte('created_at', new Date(new Date().setHours(0,0,0,0)).toISOString())
          .eq('type', 'cash'),
        
        // Total prizes awarded
        supabase
          .from('cash_matches')
          .select('prize_pool')
          .gte('created_at', seasonStart.toISOString())
      ]);

      const totalPrizes = totalPrizesData?.reduce((sum, m) => sum + (m.prize_pool || 0), 0) || 0;

      const stats: StatCard[] = [
        { 
          label: 'Prizes Awarded', 
          value: `$${totalPrizes.toLocaleString()}`, 
          iconName: 'Trophy', 
          gradient: 'from-amber-500 to-amber-600' 
        },
        { 
          label: 'Match Players', 
          value: String(cashPlayersCount || 0), 
          iconName: 'Users', 
          gradient: 'from-purple-500 to-purple-600' 
        },
        { 
          label: 'Registered Players', 
          value: String(cashPlayersCount || 0), 
          iconName: 'Target', 
          gradient: 'from-emerald-500 to-emerald-600' 
        },
        { 
          label: 'Matches Today', 
          value: String(cashMatchesTodayCount || 0), 
          iconName: 'Calendar', 
          gradient: 'from-blue-500 to-blue-600' 
        },
      ];

      return { stats, error: null };
    }
  } catch (error) {
    console.error('Error fetching rankings stats:', error);
    return {
      stats: null,
      error: error instanceof Error ? error.message : 'Failed to fetch stats',
    };
  }
}

// Re-export utility functions for backward compatibility
export { getDivisionBadgeSrc, DIVISION_BADGE_MAP } from './utils';