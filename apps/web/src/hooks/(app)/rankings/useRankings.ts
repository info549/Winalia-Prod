/**
 * useRankings Hook
 * Manages leaderboard/rankings data fetching
 * TODO: Replace mock implementations with Supabase queries
 */

import { useQuery } from '@tanstack/react-query';
import { getRankings, getRankingsStats } from '@/lib/(app)/rankings/service';
import type { RankingsFilters } from '@/lib/(app)/rankings/types';

interface UseRankingsOptions {
  filters?: Partial<RankingsFilters>;
  enabled?: boolean;
}

export function useRankings(options: UseRankingsOptions = {}) {
  const { filters = {}, enabled = true } = options;

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['rankings', filters],
    queryFn: () => getRankings(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled,
  });

  return {
    data: data?.data ?? null,
    isLoading,
    error: data?.error ?? (error ? (error as Error).message : null),
    refetch,
  };
}

export function useRankingsStats(matchType: 'ranked' | 'cash' = 'ranked') {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['rankings-stats', matchType],
    queryFn: () => getRankingsStats(matchType),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return {
    stats: data?.stats ?? null,
    isLoading,
    error: data?.error ?? (error ? (error as Error).message : null),
    refetch,
  };
}