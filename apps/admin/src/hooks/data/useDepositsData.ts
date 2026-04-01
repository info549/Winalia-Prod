import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getDeposits } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { ManualDeposit, TransactionStatus } from '@/types';

// State management for deposits
type DepositsAction =
  | { type: 'UPDATE_STATUS'; transactionId: string; status: TransactionStatus; adminNote?: string; processedBy?: string; processedAt?: string }
  | { type: 'ROLLBACK'; deposits: ManualDeposit[] };

function depositsReducer(state: ManualDeposit[], action: DepositsAction): ManualDeposit[] {
  switch (action.type) {
    case 'UPDATE_STATUS':
      return state.map(deposit =>
        deposit.id === action.transactionId
          ? { ...deposit, status: action.status, adminNote: action.adminNote, processedBy: action.processedBy, processedAt: action.processedAt } as ManualDeposit
          : deposit
      );
    case 'ROLLBACK':
      return action.deposits;
    default:
      return state;
  }
}

interface UseDepositsDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useDepositsData(options: UseDepositsDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [deposits, dispatch] = useReducer(depositsReducer, getDeposits());
  const [selectedDeposit, setSelectedDeposit] = useState<ManualDeposit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load deposits'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedDeposit when deposits state changes
  useEffect(() => {
    if (selectedDeposit) {
      const updated = deposits.find(d => d.id === selectedDeposit.id);
      if (updated) {
        setSelectedDeposit(updated);
      }
    }
  }, [deposits, selectedDeposit]);

  // Filter deposits
  const filteredDeposits = useMemo(() => {
    return deposits.filter((deposit) => {
      const matchesSearch =
        deposit.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        deposit.transactionRef.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || deposit.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [deposits, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const totalDeposits = deposits.length;
    const pendingReview = deposits.filter(d => d.status === 'pending').length;
    const autoProcessed = deposits.filter(d => d.status === 'approved' || d.status === 'completed').length;
    const rejected = deposits.filter(d => d.status === 'rejected').length;
    const totalVolume = deposits.reduce((sum, d) => sum + d.amount, 0);
    const thisWeek = deposits.filter(d => new Date(d.createdAt) >= oneWeekAgo).length;
    const avgDeposit = totalDeposits > 0 ? totalVolume / totalDeposits : 0;
    const processingRate = totalDeposits > 0 ? (autoProcessed / totalDeposits) * 100 : 0;

    return {
      // Legacy stats for backward compatibility
      total: totalDeposits,
      processed: autoProcessed,
      pending: pendingReview,
      volume: totalVolume,
      
      // Enhanced stats
      totalDeposits,
      totalTrend: 12.5,
      totalSparkline: [65, 72, 68, 75, 82, 90],
      
      pendingReview,
      pendingTrend: -8.3,
      pendingSparkline: [45, 52, 48, 42, 38, 35],
      
      autoProcessed,
      processedTrend: 15.2,
      processedSparkline: [60, 68, 72, 78, 85, 92],
      
      rejected,
      rejectedTrend: -5.1,
      rejectedSparkline: [25, 22, 20, 18, 15, 12],
      
      totalVolume,
      volumeTrend: 18.7,
      volumeSparkline: [70, 75, 80, 85, 92, 100],
      
      thisWeek,
      weekTrend: 22.4,
      weekSparkline: [55, 62, 68, 75, 82, 88],
      
      avgDeposit,
      avgTrend: 6.8,
      avgSparkline: [58, 64, 70, 76, 82, 90],
      
      processingRate,
      rateTrend: 3.2,
      rateSparkline: [75, 78, 82, 85, 88, 92],
    };
  }, [deposits]);

  return {
    data: deposits,
    filteredDeposits,
    selectedItem: selectedDeposit,
    setSelectedItem: setSelectedDeposit,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility with useTransactionsData shape
    filteredTransactions: filteredDeposits,
    selectedTransaction: selectedDeposit,
    setSelectedTransaction: setSelectedDeposit,
    refetch,
  };
}