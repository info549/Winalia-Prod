/**
 * Hook for user battle pass progress management actions
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { XPAdjustment } from '@/types/battlePass';

async function adjustUserXP(adjustment: XPAdjustment): Promise<void> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 800));
}

async function grantPremium(userId: string, seasonId: string): Promise<void> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 600));
}

async function revokePremium(userId: string, seasonId: string): Promise<void> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 600));
}

export function useUserProgressActions(seasonId: string) {
  const queryClient = useQueryClient();

  const adjustXpMutation = useMutation({
    mutationFn: adjustUserXP,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassUserProgress', seasonId] });
    },
  });

  const grantPremiumMutation = useMutation({
    mutationFn: ({ userId }: { userId: string }) => grantPremium(userId, seasonId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassUserProgress', seasonId] });
    },
  });

  const revokePremiumMutation = useMutation({
    mutationFn: ({ userId }: { userId: string }) => revokePremium(userId, seasonId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassUserProgress', seasonId] });
    },
  });

  return {
    adjustXP: adjustXpMutation.mutate,
    grantPremium: grantPremiumMutation.mutate,
    revokePremium: revokePremiumMutation.mutate,
    isAdjusting: adjustXpMutation.isPending,
    isGranting: grantPremiumMutation.isPending,
    isRevoking: revokePremiumMutation.isPending,
    error: adjustXpMutation.error || grantPremiumMutation.error || revokePremiumMutation.error,
  };
}