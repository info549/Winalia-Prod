import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getShopOwnerships } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { ShopProduct, ShopOwnership, ShopInventoryStats } from '@/types';

const LOW_STOCK_THRESHOLD = 10;

// ── Ownership reducer ─────────────────────────────────────────────────

type OwnershipAction =
  | { type: 'REVOKE'; ownershipId: string }
  | { type: 'ROLLBACK'; ownerships: ShopOwnership[] };

function ownershipReducer(state: ShopOwnership[], action: OwnershipAction): ShopOwnership[] {
  switch (action.type) {
    case 'REVOKE':
      return state.filter(o => o.id !== action.ownershipId);
    case 'ROLLBACK':
      return action.ownerships;
    default:
      return state;
  }
}

export type { OwnershipAction };

interface UseShopInventoryDataOptions {
  /** Products from the shared product reducer — keeps inventory in sync */
  products: ShopProduct[];
}

export function useShopInventoryData({ products }: UseShopInventoryDataOptions) {
  const [ownerships, dispatchOwnerships] = useReducer(ownershipReducer, getShopOwnerships());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load inventory data'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Derived: limited products only
  const limitedProducts = useMemo(
    () => products.filter(p => p.inventoryType === 'limited'),
    [products]
  );

  // Derived: low stock alerts (stock > 0 but <= threshold)
  const lowStockAlerts = useMemo(
    () => limitedProducts.filter(p => (p.stockRemaining ?? 0) > 0 && (p.stockRemaining ?? 0) <= LOW_STOCK_THRESHOLD),
    [limitedProducts]
  );

  // Derived: sold out items (stock === 0)
  const soldOutItems = useMemo(
    () => limitedProducts.filter(p => (p.stockRemaining ?? 0) === 0),
    [limitedProducts]
  );

  // Derived: ownerships filtered by product
  const getOwnershipsByProduct = useCallback(
    (productId: string) => ownerships.filter(o => o.productId === productId),
    [ownerships]
  );

  // Derived: ownerships filtered by user
  const getOwnershipsByUser = useCallback(
    (userId: string) => ownerships.filter(o => o.userId === userId),
    [ownerships]
  );

  // Stats
  const stats: ShopInventoryStats = useMemo(() => ({
    limitedItemsLive: limitedProducts.filter(p => p.status === 'active').length,
    lowStockCount: lowStockAlerts.length,
    soldOutCount: soldOutItems.length,
    totalOwnerships: ownerships.length,
  }), [limitedProducts, lowStockAlerts, soldOutItems, ownerships]);

  // Enhanced inventory stats
  const enhancedStats = useMemo(() => {
    const limitedItems = limitedProducts.filter(p => p.stockTotal !== undefined);
    const avgStock = limitedItems.length > 0
      ? limitedItems.reduce((sum, p) => sum + (p.stockRemaining ?? 0), 0) / limitedItems.length
      : 0;
    
    return {
      totalInventoryItems: limitedProducts.length,
      totalTrend: 4.5,
      totalSparkline: [18, 19, 20, 21, 22, 23],
      lowStockItems: lowStockAlerts.length,
      lowStockTrend: -8.2,
      lowStockSparkline: [12, 11, 10, 9, 8, 7],
      soldOutItems: soldOutItems.length,
      soldOutTrend: -15.3,
      soldOutSparkline: [8, 7, 6, 5, 4, 3],
      totalOwnerships: ownerships.length,
      ownershipsTrend: 22.7,
      ownershipsSparkline: [120, 135, 150, 165, 180, 195],
      avgStockLevel: avgStock,
      avgStockTrend: -3.8,
      avgStockSparkline: [45, 43, 41, 39, 37, 35],
      restockNeeded: lowStockAlerts.length + soldOutItems.length,
      restockTrend: -10.5,
      restockSparkline: [20, 18, 16, 14, 12, 10],
    };
  }, [limitedProducts, lowStockAlerts, soldOutItems, ownerships]);

  return {
    limitedProducts,
    lowStockAlerts,
    soldOutItems,
    ownerships,
    dispatchOwnerships,
    getOwnershipsByProduct,
    getOwnershipsByUser,
    stats,
    enhancedStats,
    loading,
    error,
    refetch,
  };
}
