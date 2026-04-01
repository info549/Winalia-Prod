import { useQuery } from '@tanstack/react-query';
import { getRankProgression } from '@/lib/(app)/stats/utils';

/**
 * Hook to fetch user's rank progression
 * Shows current level, XP progress, and next rank info
 */
export function useRankProgression(userId: string) {
  const {
    data: rankProgression,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['rankProgression', userId],
    queryFn: () => getRankProgression(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  return {
    rankProgression,
    isLoading,
    error: error as Error | null,
    refresh: refetch,
  };
}
