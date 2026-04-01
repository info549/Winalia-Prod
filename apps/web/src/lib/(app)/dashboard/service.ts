import { cache } from 'react';

// Types matching dashboard component expectations
export type DashboardStats = {
  label: string;
  value: string;
  delta: string;
  helper: string;
  progress: number;
  iconName?: string;
  sparklineData?: number[];
}[];

export type RecentMatch = {
  id: number;
  type: string;
  category: 'cash' | 'ranked';
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  progress: number;
  total: number;
};

export type QuickAccessCard = {
  title: string;
  href: string;
  onlineCount: number;
};

export type DashboardData = {
  userName: string;
  stats: DashboardStats;
  recentMatches: RecentMatch[];
  achievements: Achievement[];
  quickAccessCards: QuickAccessCard[];
  unreadCount: number;
};

// Cached function to get dashboard data - prevents duplicate requests
export const getDashboardData = cache(async (userId: string, supabase: any): Promise<DashboardData> => {
  
  // Fetch user profile for name and stats
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('username, display_name, win_rate, total_matches, total_earnings, rank_progress')
    .eq('user_id', userId)
    .maybeSingle();
  
  if (profileError) {
    console.error('[DashboardService] Profile fetch error:', profileError);
    // Return defaults if profile not found
    return getDefaultDashboardData();
  }
  
  // Fetch live match counts in parallel with other data
  const liveMatchCounts = await getLiveMatchCounts(supabase);

  // Fetch recent matches
  const { data: matches, error: matchesError } = await supabase
    .from('matches')
    .select('id, type, category, opponent_name, result, reward, created_at')
    .eq('player_id', userId)
    .order('created_at', { ascending: false })
    .limit(5);
  
  if (matchesError) {
    console.error('[DashboardService] Matches fetch error:', matchesError);
  }
  
  // Fetch achievements
  const { data: achievements, error: achievementsError } = await supabase
    .from('achievements')
    .select('id, title, description, completed, progress, total')
    .eq('user_id', userId)
    .order('completed', { ascending: true })
    .limit(4);
  
  if (achievementsError) {
    console.error('[DashboardService] Achievements fetch error:', achievementsError);
  }
  
  // Fetch unread notifications count
  const { count: unreadCount, error: notifError } = await supabase
    .from('notifications')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('read', false);
  
  if (notifError) {
    console.error('[DashboardService] Notifications count error:', notifError);
  }
  
  // Transform matches to component format (id as number for component)
  const recentMatches: RecentMatch[] = matches?.map((m: any, index: number) => ({
    id: index + 1, // Use incremental number for component compatibility
    type: m.type,
    category: m.category,
    opponent: m.opponent_name,
    result: m.result,
    reward: m.reward,
    date: formatTimeAgo(m.created_at),
  })) || [];
  
  // Build stats array for StatsGrid component
  const stats: DashboardStats = [
    {
      label: 'Win rate',
      value: `${Math.round(profile.win_rate || 0)}%`,
      delta: '+2.4%',
      helper: 'vs last month',
      progress: profile.win_rate || 0,
      iconName: 'Trophy',
      sparklineData: [65, 70, 68, 75, 72, 78, 82],
    },
    {
      label: 'Matches played',
      value: String(profile.total_matches || 0),
      delta: '+12',
      helper: 'this month',
      progress: Math.min((profile.total_matches || 0) / 100 * 100, 100),
      iconName: 'Gamepad2',
      sparklineData: [45, 52, 48, 60, 55, 62, 58],
    },
    {
      label: 'Total Earnings',
      value: `$${(profile.total_earnings || 0).toFixed(2)}`,
      delta: '+$45.50',
      helper: 'vs last month',
      progress: Math.min((profile.total_earnings || 0) / 500 * 100, 100),
      iconName: 'BarChart2',
      sparklineData: [120, 135, 128, 150, 145, 160, 155],
    },
    {
      label: 'Rank progress',
      value: `${profile.rank_progress || 0}/100`,
      delta: '+150 XP',
      helper: 'to next rank',
      progress: profile.rank_progress || 0,
      iconName: 'TrendingUp',
      sparklineData: [45, 48, 52, 50, 55, 58, 60],
    },
  ];
  
  // Format achievements
  const formattedAchievements: Achievement[] = achievements?.map((a: any) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    completed: a.completed,
    progress: a.progress,
    total: a.total,
  })) || [];
  
  return {
    userName: profile.display_name || profile.username || 'Player',
    stats,
    recentMatches,
    achievements: formattedAchievements,
    quickAccessCards: [
      { title: 'Winamatch', href: '/winamatch', onlineCount: 1247 },
      { title: 'Ranked', href: '/ranked', onlineCount: 3421 },
    ],
    unreadCount: unreadCount || 0,
  };
});

// Default data when user has no data yet
function getDefaultDashboardData(): DashboardData {
  return {
    userName: 'Player',
    stats: [
      {
        label: 'Win rate',
        value: '0%',
        delta: '0%',
        helper: 'vs last month',
        progress: 0,
        iconName: 'Trophy',
      },
      {
        label: 'Matches played',
        value: '0',
        delta: '0',
        helper: 'this month',
        progress: 0,
        iconName: 'Gamepad2',
      },
      {
        label: 'Total Earnings',
        value: '$0.00',
        delta: '$0.00',
        helper: 'vs last month',
        progress: 0,
        iconName: 'BarChart2',
      },
      {
        label: 'Rank progress',
        value: '0/100',
        delta: '0 XP',
        helper: 'to next rank',
        progress: 0,
        iconName: 'TrendingUp',
      },
    ],
    recentMatches: [],
    achievements: [],
    quickAccessCards: [
      { title: 'Winamatch', href: '/winamatch', onlineCount: 1247 },
      { title: 'Ranked', href: '/ranked', onlineCount: 3421 },
    ],
    unreadCount: 0,
  };
}

// Helper to format timestamps
function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
}

// Update user stats after a match (called by match service)
export async function updateUserStats(
  supabase: any,
  userId: string, 
  result: 'win' | 'loss', 
  earnings: number
): Promise<void> {
  
  // Get current stats
  const { data: profile } = await supabase
    .from('profiles')
    .select('win_rate, total_matches, total_earnings')
    .eq('user_id', userId)
    .maybeSingle();
  
  if (!profile) return;
  
  const currentWins = Math.round((profile.win_rate / 100) * profile.total_matches);
  const newTotalMatches = profile.total_matches + 1;
  const newWins = result === 'win' ? currentWins + 1 : currentWins;
  const newWinRate = (newWins / newTotalMatches) * 100;
  
  const { error } = await supabase
    .from('profiles')
    .update({
      win_rate: newWinRate,
      total_matches: newTotalMatches,
      total_earnings: profile.total_earnings + earnings,
      rank_progress: Math.min((profile.total_earnings + earnings) / 500 * 100, 100),
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);
  
  if (error) {
    console.error('[DashboardService] Failed to update stats:', error);
    throw error;
  }
}

// Get live match counts by category (winamatch = cash matches, ranked = ranked matches)
export async function getLiveMatchCounts(supabase: any): Promise<{ winamatch: number; ranked: number }> {
  
  // Count live cash matches (winamatch)
  const { count: winamatchCount, error: winamatchError } = await supabase
    .from('matches')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'in_progress')
    .eq('category', 'cash');
  
  if (winamatchError) {
    console.error('[DashboardService] Winamatch count error:', winamatchError);
  }
  
  // Count live ranked matches
  const { count: rankedCount, error: rankedError } = await supabase
    .from('matches')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'in_progress')
    .eq('category', 'ranked');
  
  if (rankedError) {
    console.error('[DashboardService] Ranked count error:', rankedError);
  }
  
  return {
    winamatch: winamatchCount || 0,
    ranked: rankedCount || 0,
  };
}
