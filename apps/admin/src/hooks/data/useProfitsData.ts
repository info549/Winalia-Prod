import { useState, useMemo, useEffect, useCallback } from 'react';
import { getProfits } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { ProfitDataSet } from '@/lib/data';
import {
  filterByMonth,
  calculateProfitSummary,
  calculateEnhancedProfitSummary,
} from '@/lib/finance/profitCalculations';

interface UseProfitsDataOptions {
  selectedMonth?: string;
}

export function useProfitsData(options: UseProfitsDataOptions = {}) {
  const { selectedMonth = 'all' } = options;
  const [profitData] = useState<ProfitDataSet>(getProfits());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load profits'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Filter data by selected month
  const filteredMatchProfits = useMemo(
    () => filterByMonth(profitData.matchProfits, selectedMonth),
    [profitData.matchProfits, selectedMonth]
  );
  const filteredShopProfits = useMemo(
    () => filterByMonth(profitData.shopProfits, selectedMonth),
    [profitData.shopProfits, selectedMonth]
  );
  const filteredPremiumProfits = useMemo(
    () => filterByMonth(profitData.premiumProfits, selectedMonth),
    [profitData.premiumProfits, selectedMonth]
  );
  const filteredTipProfits = useMemo(
    () => filterByMonth(profitData.tipProfits, selectedMonth),
    [profitData.tipProfits, selectedMonth]
  );
  const filteredTransactionProfits = useMemo(
    () => filterByMonth(profitData.transactionProfits, selectedMonth),
    [profitData.transactionProfits, selectedMonth]
  );

  // Calculate filtered summary (acts as stats)
  const stats = useMemo(
    () =>
      calculateEnhancedProfitSummary(
        filteredMatchProfits,
        filteredShopProfits,
        filteredPremiumProfits,
        filteredTipProfits,
        filteredTransactionProfits
      ),
    [
      filteredMatchProfits,
      filteredShopProfits,
      filteredPremiumProfits,
      filteredTipProfits,
      filteredTransactionProfits,
    ]
  );

  return {
    data: profitData,
    selectedItem: null,
    setSelectedItem: () => {},
    dispatch: undefined,
    loading,
    error,
    stats,
    // Domain-specific filtered data
    filteredMatchProfits,
    filteredShopProfits,
    filteredPremiumProfits,
    filteredTipProfits,
    filteredTransactionProfits,
    refetch,
  };
}
