import { useQuery } from '@tanstack/react-query';
import type { ReferralResponse } from '@/types/referrals';
import { fetchReferralData } from '@/lib/(app)/referrals/api';

interface UseReferralsOptions {
  userId: string;
}

interface UseReferralsReturn {
  data: ReferralResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useReferrals({ userId }: UseReferralsOptions): UseReferralsReturn {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['referrals', userId],
    queryFn: () => fetchReferralData({ userId }),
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