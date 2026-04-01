'use server';

import { getRankings, getRankingsStats } from '@/lib/(app)/rankings/service';
import type { RankingsFilters, RankingsResponse } from '@/lib/(app)/rankings/types';

export async function fetchRankingsAction(filters: Partial<RankingsFilters>): Promise<RankingsResponse> {
  return await getRankings(filters);
}

export async function fetchRankingsStatsAction(matchType: 'ranked' | 'cash') {
  return await getRankingsStats(matchType);
}