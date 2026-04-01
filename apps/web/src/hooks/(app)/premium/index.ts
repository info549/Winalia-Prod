import { useState, useEffect, useCallback } from 'react';
import type { PremiumPlan, PremiumBenefit, PremiumStat, ComparisonFeature, PremiumDataState } from '@/types/premium';
import { 
  fetchPremiumPlans, 
  fetchPremiumBenefits, 
  fetchPremiumStats, 
  fetchComparisonFeatures,
  fetchCurrentUserPlan 
} from '@/lib/(app)/premium/api';

export function usePremiumPlans() {
  const [state, setState] = useState<PremiumDataState<PremiumPlan[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState({ data: null, isLoading: true, error: null });
    try {
      const data = await fetchPremiumPlans();
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({ data: null, isLoading: false, error: 'Failed to load premium plans' });
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...state, refetch };
}

export function usePremiumBenefits() {
  const [state, setState] = useState<PremiumDataState<PremiumBenefit[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState({ data: null, isLoading: true, error: null });
    try {
      const data = await fetchPremiumBenefits();
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({ data: null, isLoading: false, error: 'Failed to load benefits' });
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...state, refetch };
}

export function usePremiumStats() {
  const [state, setState] = useState<PremiumDataState<PremiumStat[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState({ data: null, isLoading: true, error: null });
    try {
      const data = await fetchPremiumStats();
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({ data: null, isLoading: false, error: 'Failed to load stats' });
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...state, refetch };
}

export function useComparisonFeatures() {
  const [state, setState] = useState<PremiumDataState<ComparisonFeature[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState({ data: null, isLoading: true, error: null });
    try {
      const data = await fetchComparisonFeatures();
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({ data: null, isLoading: false, error: 'Failed to load comparison features' });
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...state, refetch };
}

// Hook to get current user's plan
export function useCurrentPlan() {
  const [state, setState] = useState<PremiumDataState<string>>({
    data: 'free', // Default to free plan
    isLoading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState({ data: 'free', isLoading: true, error: null });
    try {
      const planId = await fetchCurrentUserPlan();
      setState({ data: planId, isLoading: false, error: null });
    } catch (error) {
      console.error('[Premium Hook] Error fetching current plan:', error);
      setState({ data: 'free', isLoading: false, error: 'Failed to load current plan' });
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return state;
}