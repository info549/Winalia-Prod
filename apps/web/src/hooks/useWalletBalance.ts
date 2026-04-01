'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function useWalletBalance() {
  const [balance, setBalance] = useState(0);
  const [snipeTokens, setSnipeTokens] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWalletData();
  }, []);

  const fetchWalletData = async () => {
    try {
      console.log('[useWalletBalance] Fetching wallet data...');
      setLoading(true);
      const supabase = createClient();
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        console.log('[useWalletBalance] No user found');
        setLoading(false);
        return;
      }

      console.log('[useWalletBalance] User ID:', user.id);

      // Fetch wallet data
      console.log('[useWalletBalance] Calling /api/wallet/balance...');
      const response = await fetch('/api/wallet/balance', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('[useWalletBalance] Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('[useWalletBalance] Error response:', errorText);
        throw new Error('Failed to fetch wallet data');
      }

      const data = await response.json();
      console.log('[useWalletBalance] Received data:', data);
      
      setBalance(data.balance || 0);
      setSnipeTokens(data.snipeTokens || 0);
      
      console.log('[useWalletBalance] Updated state:', { balance: data.balance, snipeTokens: data.snipeTokens });
    } catch (err) {
      console.error('[useWalletBalance] Error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => {
    console.log('[useWalletBalance] Manual refresh triggered');
    fetchWalletData();
  };

  // Expose refresh function globally for debugging
  if (typeof window !== 'undefined') {
    (window as any).refreshWalletBalance = refresh;
  }

  return {
    balance,
    snipeTokens,
    loading,
    error,
    refresh,
  };
}
