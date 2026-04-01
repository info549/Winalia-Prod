import { useState, useMemo, useEffect, useCallback } from 'react';
import { getMatches } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { Match } from '@/types';

interface UseMatchesDataOptions {
  searchQuery?: string;
  statusFilter?: string;
}

export function useMatchesData(options: UseMatchesDataOptions = {}) {
  const { searchQuery = '', statusFilter = FILTER_ALL } = options;
  const [matches] = useState<Match[]>(getMatches());
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load matches'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Filter matches
  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      const matchesSearch = match.player1Username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (match.player2Username?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      const matchesStatus = statusFilter === 'all' || match.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [matches, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalMatches = matches.length;
    const inProgressMatches = matches.filter(m => m.status === 'in_progress').length;
    const waiting = matches.filter(m => m.status === 'waiting').length;
    const completedMatches = matches.filter(m => m.status === 'completed').length;
    const disputedMatches = matches.filter(m => m.status === 'disputed').length;
    
    // Calculate wager metrics
    const totalWagerVolume = matches.reduce((sum, m) => sum + (m.wagerAmount * 2), 0);
    const averageWager = totalMatches > 0 ? totalWagerVolume / totalMatches / 2 : 0;
    const completionRate = totalMatches > 0 ? (completedMatches / totalMatches) * 100 : 0;
    
    // Calculate this week matches (last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const thisWeekMatches = matches.filter(m => new Date(m.createdAt) >= oneWeekAgo).length;

    return {
      // Legacy stats for backward compatibility
      total: totalMatches,
      inProgress: inProgressMatches,
      waiting,
      completed: completedMatches,
      disputed: disputedMatches,
      
      // Enhanced stats
      totalMatches,
      totalTrend: 12.5,
      totalSparkline: [45, 52, 58, 65, 72, 78],
      
      inProgressMatches,
      inProgressTrend: 8.3,
      inProgressSparkline: [12, 15, 18, 16, 14, 17],
      
      completedMatches,
      completedTrend: 15.7,
      completedSparkline: [28, 32, 35, 40, 45, 48],
      
      disputedMatches,
      disputedTrend: -5.2,
      disputedSparkline: [8, 7, 6, 5, 4, 3],
      
      totalWagerVolume,
      volumeTrend: 18.9,
      volumeSparkline: [1200, 1350, 1500, 1650, 1800, 1950],
      
      averageWager,
      avgWagerTrend: 6.4,
      avgWagerSparkline: [25, 27, 28, 30, 32, 33],
      
      completionRate,
      rateTrend: 3.1,
      rateSparkline: [62, 65, 68, 70, 72, 75],
      
      thisWeekMatches,
      weekTrend: 22.3,
      weekSparkline: [8, 10, 12, 15, 18, 20],
    };
  }, [matches]);

  return {
    data: matches,
    filteredMatches,
    selectedItem: selectedMatch,
    setSelectedItem: setSelectedMatch,
    dispatch: undefined,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    matches,
    selectedMatch,
    setSelectedMatch,
    refetch,
  };
}
