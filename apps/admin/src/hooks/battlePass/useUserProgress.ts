/**
 * Hook for fetching user battle pass progress
 */

import { useQuery } from '@tanstack/react-query';
import type { UserBattlePassProgress } from '@/types/battlePass';
import { mockData } from '@/lib/battlePass/mockData';

async function fetchUserProgress(seasonId: string, searchQuery?: string): Promise<UserBattlePassProgress[]> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let users = mockData.getUserProgress(seasonId, 1000);
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    users = users.filter(user => 
      user.userName.toLowerCase().includes(query) ||
      user.userEmail.toLowerCase().includes(query) ||
      user.userId.toLowerCase().includes(query)
    );
  }
  
  return users;
}

export function useUserProgress(seasonId: string, searchQuery?: string) {
  const {
    data: users,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['battlePassUserProgress', seasonId, searchQuery],
    queryFn: () => fetchUserProgress(seasonId, searchQuery),
    enabled: !!seasonId,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  return {
    users: users ?? [],
    isLoading,
    error: error as Error | null,
    refetch,
  };
}