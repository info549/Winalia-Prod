/**
 * Hook for fetching battle pass analytics
 */

import { useQuery } from '@tanstack/react-query';
import type { BattlePassAnalytics } from '@/types/battlePass';
import { mockData } from '@/lib/battlePass/mockData';

async function fetchAnalytics(seasonId: string): Promise<BattlePassAnalytics> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockData.getAnalytics(seasonId);
}

export function useAnalytics(seasonId: string) {
  const {
    data: analytics,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['battlePassAnalytics', seasonId],
    queryFn: () => fetchAnalytics(seasonId),
    enabled: !!seasonId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return {
    analytics: analytics ?? null,
    isLoading,
    error: error as Error | null,
    refetch,
  };
}