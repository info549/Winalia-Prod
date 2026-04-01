import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { BattlePassReward } from '@/types/battlePass';

interface ClaimRewardParams {
  userId: string | null;
  rewardId: string;
}

/**
 * Claims a battle pass reward via API
 */
async function claimBattlePassReward({ userId, rewardId }: ClaimRewardParams): Promise<void> {
  if (!userId) {
    throw new Error('User ID is required');
  }
  
  try {
    const response = await fetch('/api/battle-pass/claim', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ rewardId }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to claim reward');
    }
    
    console.log('[Claim Hook] Reward claimed successfully:', rewardId);
    
    // Add a small delay to ensure transaction is committed, then refresh wallet balance
    setTimeout(() => {
      if (typeof window !== 'undefined' && (window as any).refreshWalletBalance) {
        console.log('[Claim Hook] Refreshing wallet balance after delay...');
        (window as any).refreshWalletBalance();
      }
    }, 500); // 500ms delay
  } catch (error) {
    console.error('[Claim Hook] Error:', error);
    throw new Error(
      `Failed to claim reward: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Hook to claim battle pass rewards with optimistic updates
 * Uses TanStack Query for mutation and cache invalidation
 */
export function useClaimBattlePassReward(userId: string | null) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (rewardId: string) => claimBattlePassReward({ userId, rewardId }),
    
    // Optimistic update: mark reward as claimed immediately
    onMutate: async (rewardId: string) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['battlePassRewards', userId] });

      // Snapshot previous value
      const previousRewards = queryClient.getQueryData<BattlePassReward[]>(['battlePassRewards', userId]);

      // Optimistically update to claimed state
      queryClient.setQueryData<BattlePassReward[]>(
        ['battlePassRewards', userId],
        (old) => old?.map((reward) =>
          reward.id === rewardId ? { ...reward, claimed: true } : reward
        ) ?? []
      );

      // Return context with snapshot for rollback
      return { previousRewards };
    },

    // On success, invalidate queries to refetch fresh data
    onSuccess: async () => {
      // Invalidate battle pass data
      await queryClient.invalidateQueries({ queryKey: ['battlePassRewards', userId] });
      await queryClient.invalidateQueries({ queryKey: ['battlePassProgress', userId] });
      
      // Optionally invalidate inventory to show new items
      try {
        await queryClient.invalidateQueries({ queryKey: ['inventory', userId] });
      } catch (error) {
        // Ignore inventory revalidation errors
        console.warn('Failed to revalidate inventory:', error);
      }
    },

    // On error, rollback optimistic update
    onError: (error, rewardId, context) => {
      if (context?.previousRewards) {
        queryClient.setQueryData(['battlePassRewards', userId], context.previousRewards);
      }
    },
  });

  return {
    claimReward: mutation.mutate,
    isClaiming: mutation.isPending,
    error: mutation.error as Error | null,
  };
}