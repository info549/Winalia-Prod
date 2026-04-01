import { useQuery } from '@tanstack/react-query';
import type { BattlePassProgress, BattlePassReward } from '@/types/battlePass';

/**
 * Fetches battle pass progress for a user
 */
async function getBattlePassProgress(userId: string | null): Promise<BattlePassProgress> {
  if (!userId) {
    throw new Error('User ID is required');
  }
  
  try {
    const response = await fetch('/api/battle-pass');
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch battle pass progress');
    }
    
    const data = await response.json();
    console.log('[Battle Pass Hook] Received data:', data);
    console.log('[Battle Pass Hook] Progress:', data.progress);
    return data.progress;
  } catch (error) {
    console.error('[Battle Pass Hook] Error:', error);
    throw new Error(
      `Failed to fetch battle pass progress: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Fetches battle pass rewards for a user
 */
async function getBattlePassRewards(userId: string | null): Promise<BattlePassReward[]> {
  if (!userId) {
    throw new Error('User ID is required');
  }
  
  try {
    const response = await fetch('/api/battle-pass');
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch battle pass rewards');
    }
    
    const data = await response.json();
    console.log('[Battle Pass Hook] Received rewards:', data.rewards);
    return data.rewards;
  } catch (error) {
    throw new Error(
      `Failed to fetch battle pass rewards: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Hook to fetch battle pass data (progress and rewards)
 * Uses TanStack Query for caching and revalidation
 */
export function useBattlePass(userId: string | null) {
  const {
    data: progress,
    isLoading: isLoadingProgress,
    error: progressError,
    refetch: refetchProgress,
  } = useQuery({
    queryKey: ['battlePassProgress', userId],
    queryFn: () => getBattlePassProgress(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  const {
    data: rewards,
    isLoading: isLoadingRewards,
    error: rewardsError,
    refetch: refetchRewards,
  } = useQuery({
    queryKey: ['battlePassRewards', userId],
    queryFn: () => getBattlePassRewards(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  const isLoading = isLoadingProgress || isLoadingRewards;
  const error = progressError || rewardsError;

  const refresh = async () => {
    await Promise.all([refetchProgress(), refetchRewards()]);
  };

  return {
    progress: progress ?? null,
    rewards: rewards ?? [],
    isLoading,
    error: error as Error | null,
    refresh,
  };
}