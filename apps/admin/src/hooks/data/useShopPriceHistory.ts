import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getShopPriceHistoryByProduct } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { ShopPriceHistory } from '@/types';

const PAGE_SIZE = 10;

type HistoryAction =
  | { type: 'APPEND'; entry: ShopPriceHistory }
  | { type: 'ROLLBACK'; entries: ShopPriceHistory[] };

function historyReducer(state: ShopPriceHistory[], action: HistoryAction): ShopPriceHistory[] {
  switch (action.type) {
    case 'APPEND':
      return [action.entry, ...state];
    case 'ROLLBACK':
      return action.entries;
    default:
      return state;
  }
}

export type { HistoryAction };

export function useShopPriceHistory(productId: string | null) {
  const [entries, dispatchHistory] = useReducer(
    historyReducer,
    productId ? getShopPriceHistoryByProduct(productId) : []
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState(1);

  const refetch = useCallback(async () => {
    if (!productId) return;
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load price history'));
    }
    setLoading(false);
  }, [productId]);

  useEffect(() => {
    if (productId) {
      refetch();
    }
  }, [productId, refetch]);

  const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
  const paginatedEntries = useMemo(
    () => entries.slice(0, page * PAGE_SIZE),
    [entries, page]
  );
  const hasMore = page < totalPages;
  const loadMore = useCallback(() => setPage(p => Math.min(p + 1, totalPages)), [totalPages]);

  const frequentChanges = useMemo(() => {
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    return entries.filter(e => new Date(e.changedAt).getTime() > thirtyDaysAgo).length >= 5;
  }, [entries]);

  return {
    entries: paginatedEntries,
    allEntries: entries,
    dispatchHistory,
    loading,
    error,
    refetch,
    hasMore,
    loadMore,
    frequentChanges,
    totalCount: entries.length,
  };
}
