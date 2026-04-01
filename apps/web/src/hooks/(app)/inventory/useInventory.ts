import { useQuery } from '@tanstack/react-query';
import type { InventoryItem } from '@/types/inventory';
import { getInventory } from '@/lib/(app)/inventory/service';

/**
 * Hook to fetch user inventory
 * Uses TanStack Query for caching and revalidation
 * Now uses real API service
 */
export function useInventory(userId: string) {
  const {
    data: inventoryData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['inventory', userId],
    queryFn: () => getInventory(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  return {
    items: inventoryData?.items ?? [],
    totalItems: inventoryData?.totalItems ?? 0,
    isLoading,
    error: error as Error | null,
    refresh: refetch,
  };
}