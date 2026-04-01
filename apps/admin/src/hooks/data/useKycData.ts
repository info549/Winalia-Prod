import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getKycSubmissions } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { KYCSubmission, KYCStatus } from '@/types';

// State management for KYC
type KYCAction =
  | { type: 'UPDATE_STATUS'; kycId: string; status: KYCStatus; reviewedBy?: string; reviewedAt?: string; rejectionReason?: string }
  | { type: 'ROLLBACK'; kyc: KYCSubmission[] };

function kycReducer(state: KYCSubmission[], action: KYCAction): KYCSubmission[] {
  switch (action.type) {
    case 'UPDATE_STATUS':
      return state.map(kyc =>
        kyc.id === action.kycId
          ? { ...kyc, status: action.status, reviewedBy: action.reviewedBy, reviewedAt: action.reviewedAt, rejectionReason: action.rejectionReason }
          : kyc
      );
    case 'ROLLBACK':
      return action.kyc;
    default:
      return state;
  }
}

interface UseKycDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useKycData(options: UseKycDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [kycSubmissions, dispatch] = useReducer(kycReducer, getKycSubmissions());
  const [selectedKYC, setSelectedKYC] = useState<KYCSubmission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load KYC submissions'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedKYC when kycSubmissions state changes
  useEffect(() => {
    if (selectedKYC) {
      const updatedKYC = kycSubmissions.find(k => k.id === selectedKYC.id);
      if (updatedKYC) {
        setSelectedKYC(updatedKYC);
      }
    }
  }, [kycSubmissions, selectedKYC]);

  // Filter KYC submissions
  const filteredKYC = useMemo(() => {
    return kycSubmissions.filter((kyc) => {
      const matchesSearch = kyc.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            kyc.fullName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || kyc.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [kycSubmissions, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalSubmissions = kycSubmissions.length;
    const pendingReview = kycSubmissions.filter(k => k.status === 'pending').length;
    const approvedSubmissions = kycSubmissions.filter(k => k.status === 'approved').length;
    const rejectedSubmissions = kycSubmissions.filter(k => k.status === 'rejected').length;
    const level1Count = kycSubmissions.filter(k => k.verificationLevel === 1).length;
    const level2Count = kycSubmissions.filter(k => k.verificationLevel === 2).length;
    const level3Count = kycSubmissions.filter(k => k.verificationLevel === 3).length;
    const approvalRate = totalSubmissions > 0 ? (approvedSubmissions / totalSubmissions) * 100 : 0;

    return {
      // Legacy stats for backward compatibility
      total: totalSubmissions,
      pending: pendingReview,
      approved: approvedSubmissions,
      rejected: rejectedSubmissions,
      
      // Enhanced stats
      totalSubmissions,
      totalTrend: 15.3,
      totalSparkline: [60, 68, 72, 78, 85, 92],
      
      pendingReview,
      pendingTrend: -10.2,
      pendingSparkline: [55, 50, 45, 40, 35, 30],
      
      approvedSubmissions,
      approvedTrend: 18.5,
      approvedSparkline: [58, 65, 72, 78, 85, 90],
      
      rejectedSubmissions,
      rejectedTrend: -6.8,
      rejectedSparkline: [28, 25, 22, 20, 18, 15],
      
      level1Count,
      level1Trend: 12.4,
      level1Sparkline: [50, 55, 60, 65, 70, 75],
      
      level2Count,
      level2Trend: 16.7,
      level2Sparkline: [45, 52, 58, 65, 72, 78],
      
      level3Count,
      level3Trend: 20.1,
      level3Sparkline: [35, 42, 48, 55, 62, 68],
      
      approvalRate,
      rateTrend: 5.3,
      rateSparkline: [75, 78, 82, 85, 88, 90],
    };
  }, [kycSubmissions]);

  return {
    data: kycSubmissions,
    filteredKYC,
    selectedItem: selectedKYC,
    setSelectedItem: setSelectedKYC,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    kycSubmissions,
    selectedKYC,
    setSelectedKYC,
    refetch,
  };
}
