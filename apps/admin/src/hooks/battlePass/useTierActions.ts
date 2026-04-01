/**
 * Hook for battle pass tier and reward CRUD operations
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { BattlePassTier, BattlePassReward } from '@/types/battlePass';

async function updateTier(tier: BattlePassTier): Promise<BattlePassTier> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 800));
  return {
    ...tier,
    createdAt: tier.createdAt || new Date().toISOString(),
  };
}

async function addReward(tierId: string, reward: Omit<BattlePassReward, 'id'>): Promise<BattlePassReward> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 600));
  return {
    ...reward,
    id: `reward-${Date.now()}`,
  };
}

async function updateReward(reward: BattlePassReward): Promise<BattlePassReward> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 600));
  return reward;
}

async function deleteReward(rewardId: string): Promise<void> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 400));
}

async function updateXpRequirement(tierId: string, xpRequired: number): Promise<void> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 400));
}

export function useTierActions(seasonId: string) {
  const queryClient = useQueryClient();

  const updateTierMutation = useMutation({
    mutationFn: updateTier,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassTiers', seasonId] });
    },
  });

  const addRewardMutation = useMutation({
    mutationFn: ({ tierId, reward }: { tierId: string; reward: Omit<BattlePassReward, 'id'> }) => 
      addReward(tierId, reward),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassTiers', seasonId] });
    },
  });

  const updateRewardMutation = useMutation({
    mutationFn: updateReward,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassTiers', seasonId] });
    },
  });

  const deleteRewardMutation = useMutation({
    mutationFn: deleteReward,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassTiers', seasonId] });
    },
  });

  const updateXpMutation = useMutation({
    mutationFn: ({ tierId, xpRequired }: { tierId: string; xpRequired: number }) => 
      updateXpRequirement(tierId, xpRequired),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassTiers', seasonId] });
    },
  });

  return {
    updateTier: updateTierMutation.mutate,
    addReward: addRewardMutation.mutate,
    updateReward: updateRewardMutation.mutate,
    deleteReward: deleteRewardMutation.mutate,
    updateXpRequirement: updateXpMutation.mutate,
    isUpdating: updateTierMutation.isPending || updateRewardMutation.isPending,
    isAdding: addRewardMutation.isPending,
    isDeleting: deleteRewardMutation.isPending,
    error: updateTierMutation.error || addRewardMutation.error || updateRewardMutation.error || deleteRewardMutation.error,
  };
}