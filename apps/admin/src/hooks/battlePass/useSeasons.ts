/**
 * Hook for fetching battle pass seasons
 */

import { useQuery } from '@tanstack/react-query';
import type { BattlePassSeason } from '@/types/battlePass';
import { mockData } from '@/lib/battlePass/mockData';

async function fetchSeasons(): Promise<BattlePassSeason[]> {
  // TODO: Replace with actual API call
  // const response = await fetch('/api/battle-pass/seasons');
  // return response.json();
  
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockData.seasons;
}

export function useSeasons() {
  const {
    data: seasons,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['battlePassSeasons'],
    queryFn: fetchSeasons,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return {
    seasons: seasons ?? [],
    isLoading,
    error: error as Error | null,
    refetch,
  };
}