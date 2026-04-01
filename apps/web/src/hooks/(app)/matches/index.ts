import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import type { MatchRecord, MatchStatsSummary } from '@/types/matches';
import { fetchMatchHistory, fetchMatchStats } from '@/lib/(app)/matches/api';

interface UseMatchHistoryOptions {
  userId: string;
  pageSize?: number;
}

interface UseMatchHistoryReturn {
  data: MatchRecord[];
  isLoading: boolean;
  error: string | null;
  fetchNextPage: () => void;
  hasMore: boolean;
  isFetchingMore: boolean;
  refetch: () => void;
}

export function useMatchHistory({ 
  userId, 
  pageSize = 5 
}: UseMatchHistoryOptions): UseMatchHistoryReturn {
  const {
    data: queryData,
    isLoading,
    error,
    fetchNextPage: fetchNext,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['match-history', userId],
    queryFn: ({ pageParam }) => fetchMatchHistory({ userId, cursor: pageParam, limit: pageSize }),
    getNextPageParam: (lastPage) => 
      lastPage.pagination.hasMore ? lastPage.pagination.cursor : undefined,
    initialPageParam: undefined as string | undefined,
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  // Flatten pages into single array
  const data = queryData?.pages.flatMap((page) => page.matches) ?? [];

  return {
    data,
    isLoading,
    error: error ? (error as Error).message : null,
    fetchNextPage: fetchNext,
    hasMore: hasNextPage ?? false,
    isFetchingMore: isFetchingNextPage,
    refetch,
  };
}

interface UseMatchStatsOptions {
  userId: string;
}

interface UseMatchStatsReturn {
  data: MatchStatsSummary | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMatchStats({ userId }: UseMatchStatsOptions): UseMatchStatsReturn {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['match-stats', userId],
    queryFn: () => fetchMatchStats({ userId }),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  return {
    data: data ?? null,
    isLoading,
    error: error ? (error as Error).message : null,
    refetch,
  };
}