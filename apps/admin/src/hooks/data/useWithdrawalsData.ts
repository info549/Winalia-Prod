import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getWithdrawals } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { Withdrawal, TransactionStatus } from '@/types';

// State management for withdrawals
type WithdrawalsAction =
  | { type: 'UPDATE_STATUS'; transactionId: string; status: TransactionStatus; adminNote?: string; processedBy?: string; processedAt?: string }
  | { type: 'ROLLBACK'; withdrawals: Withdrawal[] };

function withdrawalsReducer(state: Withdrawal[], action: WithdrawalsAction): Withdrawal[] {
  switch (action.type) {
    case 'UPDATE_STATUS':
      return state.map(withdrawal =>
        withdrawal.id === action.transactionId
          ? { ...withdrawal, status: action.status, adminNote: action.adminNote, processedBy: action.processedBy, processedAt: action.processedAt } as Withdrawal
          : withdrawal
      );
    case 'ROLLBACK':
      return action.withdrawals;
    default:
      return state;
  }
}

interface UseWithdrawalsDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useWithdrawalsData(options: UseWithdrawalsDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [withdrawals, dispatch] = useReducer(withdrawalsReducer, getWithdrawals());
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<Withdrawal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load withdrawals'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedWithdrawal when withdrawals state changes
  useEffect(() => {
    if (selectedWithdrawal) {
      const updated = withdrawals.find(w => w.id === selectedWithdrawal.id);
      if (updated) {
        setSelectedWithdrawal(updated);
      }
    }
  }, [withdrawals, selectedWithdrawal]);

  // Filter withdrawals
  const filteredWithdrawals = useMemo(() => {
    return withdrawals.filter((withdrawal) => {
      const matchesSearch =
        withdrawal.username.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || withdrawal.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [withdrawals, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const totalWithdrawals = withdrawals.length;
    const pendingReview = withdrawals.filter(w => w.status === 'pending').length;
    const approvedWithdrawals = withdrawals.filter(w => w.status === 'approved' || w.status === 'completed').length;
    const rejected = withdrawals.filter(w => w.status === 'rejected').length;
    const totalVolume = withdrawals.reduce((sum, w) => sum + w.amount, 0);
    const thisWeek = withdrawals.filter(w => new Date(w.createdAt) >= oneWeekAgo).length;
    const avgWithdrawal = totalWithdrawals > 0 ? totalVolume / totalWithdrawals : 0;
    const approvalRate = totalWithdrawals > 0 ? (approvedWithdrawals / totalWithdrawals) * 100 : 0;

    return {
      // Legacy stats for backward compatibility
      total: totalWithdrawals,
      pending: pendingReview,
      approved: approvedWithdrawals,
      volume: totalVolume,
      
      // Enhanced stats
      totalWithdrawals,
      totalTrend: 8.3,
      totalSparkline: [55, 62, 58, 65, 70, 75],
      
      pendingReview,
      pendingTrend: -12.5,
      pendingSparkline: [50, 45, 42, 38, 35, 30],
      
      approvedWithdrawals,
      approvedTrend: 14.7,
      approvedSparkline: [58, 65, 70, 75, 82, 88],
      
      rejected,
      rejectedTrend: -8.2,
      rejectedSparkline: [30, 28, 25, 22, 18, 15],
      
      totalVolume,
      volumeTrend: 16.4,
      volumeSparkline: [65, 70, 75, 82, 88, 95],
      
      thisWeek,
      weekTrend: 18.9,
      weekSparkline: [50, 58, 65, 72, 78, 85],
      
      avgWithdrawal,
      avgTrend: 5.6,
      avgSparkline: [60, 65, 68, 72, 78, 82],
      
      approvalRate,
      rateTrend: 4.3,
      rateSparkline: [72, 75, 78, 82, 85, 88],
    };
  }, [withdrawals]);

  return {
    data: withdrawals,
    filteredWithdrawals,
    selectedItem: selectedWithdrawal,
    setSelectedItem: setSelectedWithdrawal,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility with useTransactionsData shape
    filteredTransactions: filteredWithdrawals,
    selectedTransaction: selectedWithdrawal,
    setSelectedTransaction: setSelectedWithdrawal,
    refetch,
  };
}
