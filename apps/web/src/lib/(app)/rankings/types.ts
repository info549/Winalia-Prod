export type MatchType = 'ranked' | 'cash';
export type LeaderboardView = 'players' | 'teams';
export type TimeRange = 'This Season' | 'This Week' | 'This Day';
export type Division = 'All Divisions' | 'Elite' | 'Diamond' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze';

export type RankedPlayer = {
  rank: number;
  username: string;
  points: number;
  wins: number;
  losses: number;
  winRate: number;
  trend: 'up' | 'down' | 'same';
  change: number;
  avatar: string;
  division: string;
  countryFlag?: string;
  country?: string;
  isPremium: boolean;
};

export type CashPlayer = {
  rank: number;
  username: string;
  earnings: number;
  wins: number;
  losses: number;
  winRate: number;
  trend: 'up' | 'down' | 'same';
  change: number;
  avatar: string;
  division: string;
  countryFlag?: string;
  country?: string;
  game?: string;
  isPremium: boolean;
};

export type CashTeam = {
  rank: number;
  name: string;
  tag: string;
  earnings: number;
  winRate: number;
  matches: number;
  members: number;
  logo?: string;
};

export type StatCard = {
  label: string;
  value: string;
  iconName: 'Trophy' | 'Users' | 'Target' | 'Calendar' | 'Award';
  gradient: string;
};

export type RankingsFilters = {
  matchType: MatchType;
  leaderboardView: LeaderboardView;
  timeRange: TimeRange;
  division: Division;
  search: string;
  limit: number;
  offset: number;
};

export type RankingsData = {
  rankedPlayers: RankedPlayer[];
  cashPlayers: CashPlayer[];
  cashTeams: CashTeam[];
  rankedStats: StatCard[];
  cashStats: StatCard[];
  totalCount: number;
  hasMore: boolean;
};

export type RankingsResponse = {
  data: RankingsData | null;
  error: string | null;
};