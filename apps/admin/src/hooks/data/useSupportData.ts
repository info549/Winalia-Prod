import { useState, useMemo, useEffect, useCallback } from 'react';
import { getSupportTickets } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { SupportTicket } from '@/types';

interface UseSupportDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useSupportData(options: UseSupportDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [tickets] = useState<SupportTicket[]>(getSupportTickets());
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load support tickets'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Filter tickets
  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      const matchesSearch = t.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.subject.toLowerCase().includes(searchQuery.toLowerCase());
      return (statusFilter === 'all' || t.status === statusFilter) && matchesSearch;
    });
  }, [tickets, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => ({
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
  }), [tickets]);

  return {
    data: tickets,
    filteredTickets,
    selectedItem: selectedTicket,
    setSelectedItem: setSelectedTicket,
    dispatch: undefined,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    tickets,
    selectedTicket,
    setSelectedTicket,
    refetch,
  };
}
