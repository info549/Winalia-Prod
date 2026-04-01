/**
 * Profile Stats Types
 * Shared types for user profile statistics
 */

export interface StatsOverview {
  matchesPlayed: number;
  wins: number;
  winRate: number;
  avgKills: number;
  totalKills: number;
  currentStreak: number;
}

export interface StatsRanks {
  current: string;
  peak: string;
  points: number;
}

export interface RecentPerformance {
  match: string;
  result: string;
  kills: number;
  date: string;
}

export interface ProfileStats {
  overview: StatsOverview;
  ranks: StatsRanks;
  recentPerformance: RecentPerformance[];
}