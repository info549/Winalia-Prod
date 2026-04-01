/**
 * Types Index
 * Central barrel export for all domain types
 */

// Core types
export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeOdds: number;
  awayOdds: number;
  drawOdds?: number;
  startTime: Date;
  sport: string;
  league: string;
  status: 'upcoming' | 'live' | 'finished';
}

export interface Wager {
  id: string;
  userId: string;
  matchId: string;
  amount: number;
  odds: number;
  selection: 'home' | 'away' | 'draw';
  potentialPayout: number;
  status: 'pending' | 'won' | 'lost' | 'cancelled';
  placedAt: Date;
}

export interface User {
  id: string;
  username: string;
  email: string;
  balance: number;
  createdAt: Date;
}

export interface Payout {
  id: string;
  userId: string;
  wagerId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  processedAt?: Date;
}

// Domain type re-exports
export * from './affiliates';
export * from './battlePass';
export * from './inventory';
export * from './match';
export * from './profile';
export * from './referrals';
export * from './stats';

// Matches types - explicit to avoid Currency conflict
export {
  type MatchResult,
  type MatchRecord,
  type MatchStatsSummary,
  type PaginationMeta,
  type MatchHistoryResponse,
  type MatchDataState,
} from './matches';

// Premium types - explicit to avoid Currency conflict  
export {
  type PlanId,
  type Currency,
  type PremiumPlan,
  type PremiumBenefit,
  type PremiumStat,
  type ComparisonFeature,
  type PremiumDataState,
} from './premium';