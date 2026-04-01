import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getWallets } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { UserWallet, WalletTransaction } from '@/types';

// State management for wallets
type WalletsAction =
  | { type: 'ADJUST_BALANCE'; userId: string; amount: number; action: 'add' | 'remove'; transaction: WalletTransaction }
  | { type: 'ROLLBACK'; wallets: UserWallet[] };

function walletsReducer(state: UserWallet[], action: WalletsAction): UserWallet[] {
  switch (action.type) {
    case 'ADJUST_BALANCE':
      return state.map(wallet => {
        if (wallet.userId === action.userId) {
          const newBalance = action.action === 'add'
            ? wallet.balance + action.amount
            : wallet.balance - action.amount;
          const newTotalAdded = action.action === 'add'
            ? wallet.totalAdded + action.amount
            : wallet.totalAdded;
          const newTotalRemoved = action.action === 'remove'
            ? wallet.totalRemoved + action.amount
            : wallet.totalRemoved;
          
          return {
            ...wallet,
            balance: newBalance,
            totalAdded: newTotalAdded,
            totalRemoved: newTotalRemoved,
            transactions: [action.transaction, ...wallet.transactions],
          };
        }
        return wallet;
      });
    case 'ROLLBACK':
      return action.wallets;
    default:
      return state;
  }
}

interface UseWalletsDataOptions {
  searchQuery?: string;
}

export function useWalletsData(options: UseWalletsDataOptions = {}) {
  const { searchQuery = '' } = options;
  const [wallets, dispatch] = useReducer(walletsReducer, getWallets());
  const [selectedWallet, setSelectedWallet] = useState<UserWallet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load wallets'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedWallet when wallets state changes
  useEffect(() => {
    if (selectedWallet) {
      const updatedWallet = wallets.find(w => w.userId === selectedWallet.userId);
      if (updatedWallet) {
        setSelectedWallet(updatedWallet);
      }
    }
  }, [wallets, selectedWallet]);

  // Sort and filter wallets
  const sortedWallets = useMemo(() => {
    return [...wallets].sort((a, b) => b.balance - a.balance);
  }, [wallets]);

  const filteredWallets = useMemo(() => {
    return sortedWallets.filter((wallet) =>
      wallet.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wallet.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [sortedWallets, searchQuery]);

  // Calculate enhanced stats
  const stats = useMemo(() => {
    const totalInCirculation = wallets.reduce((sum, w) => sum + w.balance, 0);
    const totalUsers = wallets.length;
    const totalAdded = wallets.reduce((sum, w) => sum + w.totalAdded, 0);
    const totalRemoved = wallets.reduce((sum, w) => sum + w.totalRemoved, 0);
    const avgBalance = totalUsers > 0 ? totalInCirculation / totalUsers : 0;
    const transactionVolume = wallets.reduce((sum, w) => sum + w.transactions.length, 0);
    
    // Find top balance user
    const topWallet = wallets.reduce((max, w) => w.balance > max.balance ? w : max, wallets[0] || { balance: 0, username: 'N/A' });
    
    return {
      totalInCirculation,
      totalUsers,
      totalAdded,
      totalRemoved,
      // Enhanced stats with sparklines and trends
      circulationTrend: 15.3,
      circulationSparkline: [1200, 1280, 1350, 1420, 1480, totalInCirculation],
      usersTrend: 8.7,
      avgBalance,
      avgBalanceTrend: 12.4,
      avgBalanceSparkline: [250, 265, 275, 285, 295, avgBalance],
      addedTrend: 22.5,
      addedSparkline: [80, 95, 105, 115, 120, totalAdded],
      removedTrend: -5.2,
      removedSparkline: [250, 240, 230, 220, 215, totalRemoved],
      netChange: totalAdded - totalRemoved,
      netChangeTrend: 45.8,
      topBalanceUser: topWallet.username,
      topBalance: topWallet.balance,
      transactionVolume,
      transactionTrend: 18.2,
    };
  }, [wallets]);

  return {
    data: wallets,
    filteredWallets,
    selectedItem: selectedWallet,
    setSelectedItem: setSelectedWallet,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    wallets,
    selectedWallet,
    setSelectedWallet,
    refetch,
  };
}
