import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getAffiliates, getAffiliateAnalytics as fetchAffiliateAnalytics, getAffiliateStats } from '@/lib/data/getAffiliates';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { Affiliate, AffiliateAnalytics, AffiliateStats } from '@/types';

// State management for affiliates
type AffiliatesAction =
  | { type: 'UPDATE_AFFILIATE'; affiliateId: string; updates: Partial<Affiliate> }
  | { type: 'UPDATE_STATUS'; affiliateId: string; status: Affiliate['status'] }
  | { type: 'UPDATE_TIER'; affiliateId: string; tier: Affiliate['tier']; commissionRate: number }
  | { type: 'UPDATE_LINK'; affiliateId: string; customLink: string }
  | { type: 'ROLLBACK'; affiliates: Affiliate[] };

function affiliatesReducer(state: Affiliate[], action: AffiliatesAction): Affiliate[] {
  switch (action.type) {
    case 'UPDATE_AFFILIATE':
      return state.map(affiliate =>
        affiliate.id === action.affiliateId
          ? { ...affiliate, ...action.updates, updatedAt: new Date().toISOString() }
          : affiliate
      );
    case 'UPDATE_STATUS':
      return state.map(affiliate =>
        affiliate.id === action.affiliateId
          ? { ...affiliate, status: action.status, updatedAt: new Date().toISOString() }
          : affiliate
      );
    case 'UPDATE_TIER':
      return state.map(affiliate =>
        affiliate.id === action.affiliateId
          ? { 
              ...affiliate, 
              tier: action.tier, 
              commissionRate: action.commissionRate,
              updatedAt: new Date().toISOString() 
            }
          : affiliate
      );
    case 'UPDATE_LINK':
      return state.map(affiliate =>
        affiliate.id === action.affiliateId
          ? { ...affiliate, customLink: action.customLink, updatedAt: new Date().toISOString() }
          : affiliate
      );
    case 'ROLLBACK':
      return action.affiliates;
    default:
      return state;
  }
}

interface UseAffiliatesDataOptions {
  searchQuery?: string;
  statusFilter?: string;
  tierFilter?: string;
}

export function useAffiliatesData(options: UseAffiliatesDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL, tierFilter = FILTER_ALL } = options;
  const [affiliates, dispatch] = useReducer(affiliatesReducer, getAffiliates());
  const [selectedAffiliate, setSelectedAffiliate] = useState<Affiliate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Simulate async data fetch
  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load affiliates'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedAffiliate when affiliates state changes
  useEffect(() => {
    if (selectedAffiliate) {
      const updatedAffiliate = affiliates.find(a => a.id === selectedAffiliate.id);
      if (updatedAffiliate) {
        setSelectedAffiliate(updatedAffiliate);
      }
    }
  }, [affiliates, selectedAffiliate]);

  // Filter affiliates based on search, status, and tier
  const filteredAffiliates = useMemo(() => {
    return affiliates.filter((affiliate) => {
      const matchesSearch = 
        affiliate.username?.toLowerCase().includes(searchQuery.toLowerCase()) || 
        affiliate.affiliateCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        affiliate.displayName?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || affiliate.status === statusFilter;
      const matchesTier = tierFilter === 'all' || affiliate.tier === tierFilter;
      return matchesSearch && matchesStatus && matchesTier;
    });
  }, [affiliates, searchQuery, statusFilter, tierFilter]);

  // Get affiliate analytics
  const getAffiliateAnalytics = (affiliateId: string): AffiliateAnalytics | null => {
    return fetchAffiliateAnalytics(affiliateId);
  };

  // Calculate stats
  const stats = useMemo(() => getAffiliateStats(), []);

  return {
    data: affiliates,
    filteredAffiliates,
    selectedItem: selectedAffiliate,
    setSelectedItem: setSelectedAffiliate,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    affiliates,
    selectedAffiliate,
    setSelectedAffiliate,
    getAffiliateAnalytics,
    refetch,
  };
}