export type MatchResult = 'Win' | 'Loss' | 'Draw';

export type Currency = 'eur' | 'wcoins';

export interface MatchRecord {
  id: string;
  type: string;
  opponent: string;
  result: MatchResult;
  kills: number;
  earnings: number;
  date: string; // ISO string
  time?: string;
  duration: string;
  xp: number;
  access: number;
  currency?: Currency;
}

export interface MatchStatsSummary {
  totalMatches: number;
  wins: number;
  winRate: number;
  thisWeek: number;
  totalEarnings: number;
  avgDuration: string;
}

export interface PaginationMeta {
  cursor?: string;
  hasMore: boolean;
}

export interface MatchHistoryResponse {
  matches: MatchRecord[];
  pagination: PaginationMeta;
}

export interface MatchDataState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}