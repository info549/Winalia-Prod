/**
 * Hook for fetching battle pass tiers
 */

import { useQuery } from '@tanstack/react-query';
import type { BattlePassTier } from '@/types/battlePass';
import { mockData } from '@/lib/battlePass/mockData';

async function fetchTiers(seasonId: string): Promise<BattlePassTier[]> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockData.getTiers(seasonId);
}

export function useTiers(seasonId: string) {
  const {
    data: tiers,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['battlePassTiers', seasonId],
    queryFn: () => fetchTiers(seasonId),
    enabled: !!seasonId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return {
    tiers: tiers ?? [],
    isLoading,
    error: error as Error | null,
    refetch,
  };
}