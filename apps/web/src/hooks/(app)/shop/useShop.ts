/**
 * useShop Hook
 * Manages shop data fetching and purchases
 * TODO: Replace mock implementations with Supabase queries
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getShopData, purchaseItem, sendGift } from '@/lib/(app)/shop/service';
import type { ShopFilters } from '@/lib/(app)/shop/types';

interface UseShopOptions {
  filters?: ShopFilters;
  enabled?: boolean;
}

export function useShop(options: UseShopOptions = {}) {
  const { filters, enabled = true } = options;

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['shop', filters],
    queryFn: () => getShopData(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled,
  });

  return {
    groups: data?.groups ?? [],
    userBalance: data?.userBalance ?? 0,
    isLoading,
    error: error ? (error as Error).message : null,
    refetch,
  };
}

export function usePurchase() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (itemId: string) => purchaseItem(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shop'] });
      queryClient.invalidateQueries({ queryKey: ['wallet'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  return {
    purchase: mutation.mutate,
    isPurchasing: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}

export function useSendGift() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ itemId, recipient }: { itemId: string; recipient: string }) => sendGift(itemId, recipient),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shop'] });
      queryClient.invalidateQueries({ queryKey: ['wallet'] });
    },
  });

  return {
    sendGift: mutation.mutate,
    isSending: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}