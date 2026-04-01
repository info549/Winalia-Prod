import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getUsers, getUserHistory as fetchUserHistory } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { User, UserHistory } from '@/types';

// State management for users
type UsersAction =
  | { type: 'BAN_USER'; userId: string; banInfo: User['banInfo'] }
  | { type: 'UNBAN_USER'; userId: string }
  | { type: 'UPDATE_PREMIUM'; userId: string; premiumTier: User['premiumTier'] }
  | { type: 'UPDATE_BALANCE'; userId: string; newBalance: number }
  | { type: 'UPDATE_USER'; userId: string; updates: Partial<User> }
  | { type: 'ROLLBACK'; users: User[] };

function usersReducer(state: User[], action: UsersAction): User[] {
  switch (action.type) {
    case 'BAN_USER':
      return state.map(user =>
        user.id === action.userId
          ? { ...user, status: 'banned', banInfo: action.banInfo }
          : user
      );
    case 'UNBAN_USER':
      return state.map(user =>
        user.id === action.userId
          ? { ...user, status: 'active', banInfo: { isBanned: false } }
          : user
      );
    case 'UPDATE_PREMIUM':
      return state.map(user =>
        user.id === action.userId
          ? { ...user, premiumTier: action.premiumTier }
          : user
      );
    case 'UPDATE_BALANCE':
      return state.map(user =>
        user.id === action.userId
          ? { ...user, balance: action.newBalance }
          : user
      );
    case 'UPDATE_USER':
      return state.map(user =>
        user.id === action.userId
          ? { ...user, ...action.updates }
          : user
      );
    case 'ROLLBACK':
      return action.users;
    default:
      return state;
  }
}

interface UseUsersDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useUsersData(options: UseUsersDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [users, dispatch] = useReducer(usersReducer, getUsers());
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Simulate async data fetch
  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load users'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedUser when users state changes
  useEffect(() => {
    if (selectedUser) {
      const updatedUser = users.find(u => u.id === selectedUser.id);
      if (updatedUser) {
        setSelectedUser(updatedUser);
      }
    }
  }, [users, selectedUser]);

  // Filter users based on search and status
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch = 
        user.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [users, searchQuery, statusFilter]);

  // Get user history
  const getUserHistory = (userId: string): UserHistory | null => {
    return fetchUserHistory(userId);
  };

  // Calculate enhanced stats
  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter(u => u.status === 'active').length;
    const premium = users.filter(u => u.premiumTier !== 'none').length;
    const kycVerified = users.filter(u => u.kycStatus === 'approved').length;
    const kycPending = users.filter(u => u.kycStatus === 'pending').length;
    const banned = users.filter(u => u.status === 'banned').length;
    
    // Calculate average balance
    const totalBalance = users.reduce((sum, u) => sum + u.balance, 0);
    const averageBalance = total > 0 ? totalBalance / total : 0;
    
    // Generate mock sparkline data (7 days)
    const generateSparkline = () => Array.from({ length: 7 }, () => Math.floor(Math.random() * 30) + 70);
    
    return {
      total,
      totalTrend: 12.5,
      totalSparkline: generateSparkline(),
      newThisWeek: Math.floor(total * 0.05),
      active,
      activeTrend: 8.3,
      activeSparkline: generateSparkline(),
      activeToday: Math.floor(active * 0.3),
      premium,
      premiumTrend: 15.2,
      premiumSparkline: generateSparkline(),
      conversionRate: total > 0 ? Math.round((premium / total) * 100) : 0,
      kycVerified,
      kycPending,
      kycTrend: 5.7,
      kycSparkline: generateSparkline(),
      banned,
      bannedTrend: -2.1,
      newRegistrations: Math.floor(total * 0.05),
      newRegTrend: 18.4,
      averageBalance,
      balanceTrend: 6.8,
      retentionRate: 78,
      retentionTrend: 3.2,
    };
  }, [users]);

  return {
    data: users,
    filteredUsers,
    selectedItem: selectedUser,
    setSelectedItem: setSelectedUser,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    users,
    selectedUser,
    setSelectedUser,
    getUserHistory,
    refetch,
  };
}
