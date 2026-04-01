import { useQuery } from '@tanstack/react-query';
import type { AffiliateResponse } from '@/types/affiliates';
import { fetchAffiliateData } from '@/lib/(app)/affiliates/api';

interface UseAffiliatesOptions {
  userId: string;
}

interface UseAffiliatesReturn {
  data: AffiliateResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useAffiliates({ userId }: UseAffiliatesOptions): UseAffiliatesReturn {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['affiliates', userId],
    queryFn: () => fetchAffiliateData({ userId }),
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