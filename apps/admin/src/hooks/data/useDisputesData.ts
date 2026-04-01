import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getDisputes } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { Dispute, DisputeStatus } from '@/types';

// State management for disputes
type DisputesAction =
  | { type: 'UPDATE_STATUS'; disputeId: string; status: DisputeStatus; resolution?: string; resolvedBy?: string; resolvedAt?: string }
  | { type: 'FORCE_VICTORY'; disputeId: string; winnerId: string; winnerUsername: string; resolution: string; resolvedBy: string; resolvedAt: string }
  | { type: 'ROLLBACK'; disputes: Dispute[] };

function disputesReducer(state: Dispute[], action: DisputesAction): Dispute[] {
  switch (action.type) {
    case 'UPDATE_STATUS':
      return state.map(dispute =>
        dispute.id === action.disputeId
          ? { ...dispute, status: action.status, resolution: action.resolution, resolvedBy: action.resolvedBy, resolvedAt: action.resolvedAt }
          : dispute
      );
    case 'FORCE_VICTORY':
      return state.map(dispute =>
        dispute.id === action.disputeId
          ? { ...dispute, status: 'resolved', resolution: action.resolution, resolvedBy: action.resolvedBy, resolvedAt: action.resolvedAt }
          : dispute
      );
    case 'ROLLBACK':
      return action.disputes;
    default:
      return state;
  }
}

interface UseDisputesDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useDisputesData(options: UseDisputesDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [disputes, dispatch] = useReducer(disputesReducer, getDisputes());
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load disputes'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedDispute when disputes state changes
  useEffect(() => {
    if (selectedDispute) {
      const updatedDispute = disputes.find(d => d.id === selectedDispute.id);
      if (updatedDispute) {
        setSelectedDispute(updatedDispute);
      }
    }
  }, [disputes, selectedDispute]);

  // Filter disputes
  const filteredDisputes = useMemo(() => {
    return disputes.filter((d) => {
      const matchesSearch = d.reporterUsername.toLowerCase().includes(searchQuery.toLowerCase());
      return (statusFilter === 'all' || d.status === statusFilter) && matchesSearch;
    });
  }, [disputes, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalDisputes = disputes.length;
    const openDisputes = disputes.filter(d => d.status === 'open').length;
    const underReviewDisputes = disputes.filter(d => d.status === 'under_review').length;
    const resolvedDisputes = disputes.filter(d => d.status === 'resolved').length;
    
    // Calculate this week disputes (last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const thisWeekDisputes = disputes.filter(d => new Date(d.createdAt) >= oneWeekAgo).length;
    
    // Calculate average resolution time (in hours)
    const resolvedWithTime = disputes.filter(d => d.status === 'resolved' && d.resolvedAt);
    const avgResolutionTime = resolvedWithTime.length > 0
      ? resolvedWithTime.reduce((sum, d) => {
          const created = new Date(d.createdAt).getTime();
          const resolved = new Date(d.resolvedAt!).getTime();
          return sum + (resolved - created) / (1000 * 60 * 60); // Convert to hours
        }, 0) / resolvedWithTime.length
      : 0;
    
    // Calculate resolution rate
    const resolutionRate = totalDisputes > 0 ? (resolvedDisputes / totalDisputes) * 100 : 0;
    
    // Calculate pending actions
    const pendingActions = openDisputes + underReviewDisputes;

    return {
      // Legacy stats for backward compatibility
      total: totalDisputes,
      open: openDisputes,
      underReview: underReviewDisputes,
      resolved: resolvedDisputes,
      
      // Enhanced stats
      totalDisputes,
      totalTrend: 8.7,
      totalSparkline: [32, 38, 42, 48, 54, 58],
      
      openDisputes,
      openTrend: 12.3,
      openSparkline: [8, 10, 12, 14, 16, 18],
      
      underReviewDisputes,
      reviewTrend: 5.4,
      reviewSparkline: [12, 14, 15, 16, 17, 18],
      
      resolvedDisputes,
      resolvedTrend: 15.2,
      resolvedSparkline: [18, 22, 26, 30, 34, 38],
      
      thisWeekDisputes,
      weekTrend: 18.9,
      weekSparkline: [5, 7, 9, 11, 13, 15],
      
      avgResolutionTime,
      resolutionTimeTrend: -8.5,
      resolutionTimeSparkline: [28, 26, 24, 22, 20, 18],
      
      resolutionRate,
      rateTrend: 6.8,
      rateSparkline: [58, 62, 65, 68, 70, 72],
      
      pendingActions,
      pendingTrend: 7.2,
      pendingSparkline: [20, 22, 24, 26, 28, 30],
    };
  }, [disputes]);

  return {
    data: disputes,
    filteredDisputes,
    selectedItem: selectedDispute,
    setSelectedItem: setSelectedDispute,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    disputes,
    selectedDispute,
    setSelectedDispute,
    refetch,
  };
}
