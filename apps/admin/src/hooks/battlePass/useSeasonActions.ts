/**
 * Hook for battle pass season CRUD operations
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { BattlePassSeason } from '@/types/battlePass';
import { mockData } from '@/lib/battlePass/mockData';

async function createSeason(season: Omit<BattlePassSeason, 'id' | 'createdAt' | 'updatedAt'>): Promise<BattlePassSeason> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const newSeason: BattlePassSeason = {
    ...season,
    id: `season-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  return newSeason;
}

async function updateSeason(season: BattlePassSeason): Promise<BattlePassSeason> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    ...season,
    updatedAt: new Date().toISOString(),
  };
}

async function deleteSeason(id: string): Promise<void> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 500));
}

async function activateSeason(id: string): Promise<BattlePassSeason> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const season = mockData.seasons.find(s => s.id === id);
  if (!season) throw new Error('Season not found');
  
  return {
    ...season,
    status: 'active',
    updatedAt: new Date().toISOString(),
  };
}

async function cloneSeason(id: string, newName: string): Promise<BattlePassSeason> {
  // TODO: Replace with actual API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const season = mockData.seasons.find(s => s.id === id);
  if (!season) throw new Error('Season not found');
  
  const clonedSeason: BattlePassSeason = {
    ...season,
    id: `season-${Date.now()}`,
    name: newName,
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  return clonedSeason;
}

export function useSeasonActions() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createSeason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassSeasons'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateSeason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassSeasons'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteSeason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassSeasons'] });
    },
  });

  const activateMutation = useMutation({
    mutationFn: activateSeason,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassSeasons'] });
    },
  });

  const cloneMutation = useMutation({
    mutationFn: ({ id, newName }: { id: string; newName: string }) => cloneSeason(id, newName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['battlePassSeasons'] });
    },
  });

  return {
    createSeason: createMutation.mutate,
    updateSeason: updateMutation.mutate,
    deleteSeason: deleteMutation.mutate,
    activateSeason: activateMutation.mutate,
    cloneSeason: cloneMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isActivating: activateMutation.isPending,
    isCloning: cloneMutation.isPending,
    error: createMutation.error || updateMutation.error || deleteMutation.error || activateMutation.error || cloneMutation.error,
  };
}