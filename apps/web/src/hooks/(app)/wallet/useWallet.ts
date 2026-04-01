/**
 * useWallet Hook
 * Manages wallet data fetching and mutations
 * TODO: Replace mock implementations with Supabase queries
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getWalletData, processDeposit, processWithdraw } from '@/lib/(app)/wallet/service';
import type { DepositRequest, WithdrawRequest } from '@/lib/(app)/wallet/types';

export function useWallet() {
  // TODO: Get userId from Supabase auth context
  // const { user } = useSupabaseAuth();
  // const userId = user?.id;

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['wallet'],
    queryFn: () => getWalletData(),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  return {
    balance: data?.balance ?? null,
    transactions: data?.transactions ?? [],
    paymentMethods: data?.paymentMethods ?? [],
    isLoading,
    error: error ? (error as Error).message : null,
    refetch,
  };
}

export function useDeposit() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (request: DepositRequest) => processDeposit(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet'] });
    },
  });

  return {
    deposit: mutation.mutate,
    isDepositing: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}

export function useWithdraw() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (request: WithdrawRequest) => processWithdraw(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet'] });
    },
  });

  return {
    withdraw: mutation.mutate,
    isWithdrawing: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}