import { useQuery } from '@tanstack/react-query';
import { getLeaderboardStats, getUserGlobalRanking } from '@/lib/(app)/stats/utils';

/**
 * Hook to fetch leaderboard stats
 * Shows top players by earnings
 */
export function useLeaderboard(limit: number = 100) {
  const {
    data: leaderboard,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['leaderboard', limit],
    queryFn: () => getLeaderboardStats(limit),
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: 2,
  });

  return {
    leaderboard,
    isLoading,
    error: error as Error | null,
    refresh: refetch,
  };
}

/**
 * Hook to fetch user's global ranking
 * Shows user's rank and percentile
 */
export function useUserGlobalRanking(userId: string) {
  const {
    data: globalRanking,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['globalRanking', userId],
    queryFn: () => getUserGlobalRanking(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  return {
    globalRanking,
    isLoading,
    error: error as Error | null,
    refresh: refetch,
  };
}
