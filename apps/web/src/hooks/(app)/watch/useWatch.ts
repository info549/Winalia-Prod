/**
 * useWatch Hook
 * Manages live streams data fetching
 * TODO: Replace mock implementations with Supabase/Twitch API
 */

import { useQuery } from '@tanstack/react-query';
import { getStreams } from '@/lib/(app)/watch/service';
import type { WatchFilters } from '@/lib/(app)/watch/types';

interface UseWatchOptions {
  filters?: WatchFilters;
  enabled?: boolean;
}

export function useWatch(options: UseWatchOptions = {}) {
  const { filters, enabled = true } = options;

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['streams', filters],
    queryFn: () => getStreams(filters),
    staleTime: 1000 * 30, // 30 seconds - streams update frequently
    enabled,
  });

  return {
    streams: data?.streams ?? [],
    totalViewers: data?.totalViewers ?? 0,
    liveCount: data?.liveCount ?? 0,
    isLoading,
    error: error ? (error as Error).message : null,
    refetch,
  };
}