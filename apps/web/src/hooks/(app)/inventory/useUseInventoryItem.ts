import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { InventoryItem } from '@/types/inventory';

interface UseInventoryItemParams {
  userId: string;
  itemId: string;
}

/**
 * Uses an inventory item via Supabase RPC
 * TODO: Replace with actual Supabase client and RPC call
 */
async function useInventoryItem({ userId, itemId }: UseInventoryItemParams): Promise<void> {
  try {
    // TODO: Replace with actual Supabase RPC call
    // const { error } = await supabase.rpc('use_inventory_item', {
    //   user_id: userId,
    //   item_id: itemId,
    // });
    // if (error) throw new Error(`Failed to use item: ${error.message}`);

    // Placeholder implementation - simulates API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Simulate random failure for testing error handling
    if (Math.random() < 0.1) {
      throw new Error('Item cannot be used at this time');
    }
  } catch (error) {
    throw new Error(
      `Failed to use inventory item: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Hook to use inventory items with optimistic updates
 * Uses TanStack Query for mutation and cache invalidation
 */
export function useUseInventoryItem(userId: string) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (itemId: string) => useInventoryItem({ userId, itemId }),
    
    // Optimistic update: decrement quantity immediately
    onMutate: async (itemId: string) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['inventory', userId] });

      // Snapshot previous value
      const previousItems = queryClient.getQueryData<InventoryItem[]>(['inventory', userId]);

      // Optimistically update to decremented quantity
      queryClient.setQueryData<InventoryItem[]>(
        ['inventory', userId],
        (old) => old?.map((item) =>
          item.id === itemId && item.quantity > 0
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ).filter(item => item.quantity > 0) ?? []
      );

      // Return context with snapshot for rollback
      return { previousItems };
    },

    // On success, invalidate queries to refetch fresh data
    onSuccess: async () => {
      // Invalidate inventory to refetch
      await queryClient.invalidateQueries({ queryKey: ['inventory', userId] });
    },

    // On error, rollback optimistic update
    onError: (error, itemId, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(['inventory', userId], context.previousItems);
      }
    },
  });

  return {
    useItem: mutation.mutate,
    isUsing: mutation.isPending,
    error: mutation.error as Error | null,
  };
}