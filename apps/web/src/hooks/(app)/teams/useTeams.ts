/**
 * useTeams Hook
 * Manages teams data fetching and mutations
 * TODO: Replace mock implementations with Supabase queries
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTeamsData, createTeam, acceptInvite, declineInvite, deleteTeam } from '@/lib/(app)/teams/service';

interface UseTeamsOptions {
  enabled?: boolean;
}

export function useTeams(options: UseTeamsOptions = {}) {
  const { enabled = true } = options;

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['teams'],
    queryFn: () => getTeamsData(),
    staleTime: 1000 * 60 * 2, // 2 minutes
    enabled,
  });

  return {
    myTeam: data?.myTeam ?? null,
    publicTeams: data?.publicTeams ?? [],
    pendingInvites: data?.pendingInvites ?? [],
    pendingTeams: data?.pendingTeams ?? [],
    avatarOptions: data?.avatarOptions ?? [],
    isLoading,
    error: error ? (error as Error).message : null,
    refetch,
  };
}

export function useCreateTeam() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ name, memberIds }: { name: string; memberIds: number[] }) => createTeam(name, memberIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });

  return {
    createTeam: mutation.mutate,
    isCreating: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}

export function useAcceptInvite() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (inviteId: string) => acceptInvite(inviteId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });

  return {
    acceptInvite: mutation.mutate,
    isAccepting: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}

export function useDeclineInvite() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (inviteId: string) => declineInvite(inviteId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });

  return {
    declineInvite: mutation.mutate,
    isDeclining: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}

export function useDeleteTeam() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (teamId: string) => deleteTeam(teamId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });

  return {
    deleteTeam: mutation.mutate,
    isDeleting: mutation.isPending,
    error: mutation.error ? (mutation.error as Error).message : null,
  };
}