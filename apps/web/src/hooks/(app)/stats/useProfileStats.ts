import { useQuery } from '@tanstack/react-query';
import { getProfileStats } from '@/lib/(app)/stats/service';

/**
 * Hook to fetch user profile stats
 * Uses TanStack Query for caching and revalidation
 */
export function useProfileStats(userId: string) {
  console.log('[Stats Hook] useProfileStats called with userId:', userId);
  
  const {
    data: stats,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['profileStatsFinal', userId], // Force cache refresh with new key
    queryFn: () => {
      console.log('[Stats Hook] QueryFn called for userId:', userId);
      return getProfileStats(userId);
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  console.log('[Stats Hook] Query state:', { isLoading, error, hasData: !!stats });

  return {
    stats,
    isLoading,
    error: error as Error | null,
    refresh: refetch,
  };
}
