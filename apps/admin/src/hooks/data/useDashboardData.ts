import { useState, useMemo, useEffect, useCallback } from 'react';
import { getDashboard } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { DashboardData } from '@/lib/data';

export function useDashboardData() {
  const [dashboardData] = useState<DashboardData>(getDashboard());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load dashboard'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  const stats = useMemo(() => dashboardData.stats, [dashboardData]);

  return {
    data: dashboardData,
    selectedItem: null,
    setSelectedItem: () => {},
    dispatch: undefined,
    loading,
    error,
    stats,
    // Domain-specific accessors
    recentDeposits: dashboardData.recentDeposits,
    recentWithdrawals: dashboardData.recentWithdrawals,
    recentDisputes: dashboardData.recentDisputes,
    recentTickets: dashboardData.recentTickets,
    revenueChart: dashboardData.revenueChart,
    refetch,
  };
}