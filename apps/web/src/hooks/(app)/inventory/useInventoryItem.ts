import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useInventoryItem } from '@/lib/(app)/inventory/service';
import { createClient } from '@/lib/supabase/client';

/**
 * Hook to use/equip/unequip inventory items
 * Uses TanStack Query for optimistic updates
 */
export function useInventoryItemAction() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ itemId, action }: { itemId: string; action?: 'use' | 'equip' | 'unequip' }) => {
      // Get current user ID
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('User not authenticated');
      }
      
      return useInventoryItem({ userId: user.id, itemId, action });
    },
    onSuccess: (data, variables) => {
      console.log('[Inventory Hook] Item action successful:', data);
      
      // Invalidate inventory query to refresh data
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      
      // Show success message
      if (data.success) {
        // You could add a toast notification here
        console.log('[Inventory Hook] Success:', data.message);
      }
    },
    onError: (error) => {
      console.error('[Inventory Hook] Item action failed:', error);
      // You could add an error toast notification here
    },
  });

  return {
    useItem: mutation.mutate,
    equipItem: (itemId: string) => mutation.mutate({ itemId, action: 'equip' }),
    unequipItem: (itemId: string) => mutation.mutate({ itemId, action: 'unequip' }),
    isLoading: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
