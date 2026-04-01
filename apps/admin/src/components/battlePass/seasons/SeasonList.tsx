'use client';

import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Copy, Play, Calendar, DollarSign, Trophy } from 'lucide-react';
import { useSeasons } from '@/hooks/battlePass/useSeasons';
import { useSeasonActions } from '@/hooks/battlePass/useSeasonActions';
import { SeasonForm } from './SeasonForm'
import { DeleteConfirmationModal } from '@/components/shop/DeleteConfirmationModal';
import { useToast } from '@/lib/toast';
import type { BattlePassSeason, SeasonStatus } from '@/types/battlePass';

export function SeasonList() {
  const { seasons, isLoading, error, refetch } = useSeasons();
  const { deleteSeason, activateSeason, cloneSeason, isDeleting, isActivating, isCloning } = useSeasonActions();
  const { addToast } = useToast();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSeason, setEditingSeason] = useState<BattlePassSeason | null>(null);
  const [deletingSeason, setDeletingSeason] = useState<BattlePassSeason | null>(null);
  const [cloningSeasonId, setCloningSeasonId] = useState<string | null>(null);

  const handleCreate = () => {
    setEditingSeason(null);
    setShowCreateModal(true);
  };

  const handleEdit = (season: BattlePassSeason) => {
    setEditingSeason(season);
    setShowCreateModal(true);
  };

  const handleDelete = async () => {
    if (!deletingSeason) return;
    
    return new Promise<void>((resolve, reject) => {
      deleteSeason(deletingSeason.id, {
        onSuccess: () => {
          addToast({ type: 'success', title: 'Season Deleted', message: `${deletingSeason.name} has been deleted` });
          setDeletingSeason(null);
          resolve();
        },
        onError: (error) => {
          addToast({ type: 'error', title: 'Delete Failed', message: error.message });
          reject(error);
        },
      });
    });
  };

  const handleActivate = (season: BattlePassSeason) => {
    activateSeason(season.id, {
      onSuccess: () => {
        addToast({ type: 'success', title: 'Season Activated', message: `${season.name} is now active` });
      },
      onError: (error) => {
        addToast({ type: 'error', title: 'Activation Failed', message: error.message });
      },
    });
  };

  const handleClone = (season: BattlePassSeason) => {
    const newName = `${season.name} (Copy)`;
    setCloningSeasonId(season.id);
    cloneSeason({ id: season.id, newName }, {
      onSuccess: () => {
        addToast({ type: 'success', title: 'Season Cloned', message: `Created ${newName}` });
        setCloningSeasonId(null);
      },
      onError: (error) => {
        addToast({ type: 'error', title: 'Clone Failed', message: error.message });
        setCloningSeasonId(null);
      },
    });
  };

  const getStatusBadge = (status: SeasonStatus) => {
    const styles = {
      active: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300',
      draft: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
      scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
      ended: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
    };

    return (
      <span className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 rounded-xl bg-surface-alt animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-error-500/20 bg-error-500/10 p-6 text-center">
        <p className="text-error-600 dark:text-error-400 font-medium">Failed to load seasons</p>
        <p className="text-sm text-error-600/70 dark:text-error-400/70 mt-1">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 px-4 py-2 rounded-lg bg-error-600 text-white hover:bg-error-700 transition-colors text-sm font-medium"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-color">All Seasons</h3>
            <p className="text-sm text-text-color-secondary mt-1">
              {seasons.length} season{seasons.length !== 1 ? 's' : ''} total
            </p>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Create Season
          </button>
        </div>

        {/* Seasons Grid */}
        {seasons.length === 0 ? (
          <div className="rounded-xl border border-border-color bg-surface p-12 text-center">
            <Trophy className="w-16 h-16 text-text-color-muted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-color mb-2">No Seasons Yet</h3>
            <p className="text-text-color-secondary mb-6">Create your first battle pass season to get started</p>
            <button
              onClick={handleCreate}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors font-medium"
            >
              Create First Season
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {seasons.map((season) => (
              <div
                key={season.id}
                className={`rounded-xl border bg-surface p-6 transition-all hover:shadow-lg ${
                  season.status === 'active'
                    ? 'border-purple-500/30 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10'
                    : 'border-border-color'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-lg font-semibold text-text-color">{season.name}</h4>
                      {getStatusBadge(season.status)}
                    </div>
                    <p className="text-sm text-text-color-secondary line-clamp-2">{season.description}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="rounded-lg bg-surface-alt p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Trophy className="w-3.5 h-3.5 text-purple-500" />
                      <p className="text-xs text-text-color-muted">Tiers</p>
                    </div>
                    <p className="text-lg font-bold text-text-color">{season.maxTier}</p>
                  </div>
                  <div className="rounded-lg bg-surface-alt p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <DollarSign className="w-3.5 h-3.5 text-green-500" />
                      <p className="text-xs text-text-color-muted">Price</p>
                    </div>
                    <p className="text-lg font-bold text-text-color">${season.price}</p>
                  </div>
                  <div className="rounded-lg bg-surface-alt p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      <p className="text-xs text-text-color-muted">Days</p>
                    </div>
                    <p className="text-lg font-bold text-text-color">
                      {Math.ceil((new Date(season.endDate).getTime() - new Date(season.startDate).getTime()) / (1000 * 60 * 60 * 24))}
                    </p>
                  </div>
                </div>

                {/* Dates */}
                <div className="text-xs text-text-color-secondary mb-4">
                  <span>{formatDate(season.startDate)}</span>
                  <span className="mx-2">→</span>
                  <span>{formatDate(season.endDate)}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.location.href = `/battle-pass/seasons/${season.id}`}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white transition-colors text-sm font-medium"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Manage Tiers
                  </button>
                  <button
                    onClick={() => handleEdit(season)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-alt hover:bg-surface-hover text-text-color-secondary hover:text-text-color transition-colors text-sm font-medium"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  {season.status !== 'active' && (
                    <button
                      onClick={() => handleActivate(season)}
                      disabled={isActivating}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-success-600 hover:bg-success-700 text-white transition-colors text-sm font-medium disabled:opacity-50"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Activate
                    </button>
                  )}
                  <button
                    onClick={() => handleClone(season)}
                    disabled={isCloning && cloningSeasonId === season.id}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-alt hover:bg-surface-hover text-text-color-secondary hover:text-text-color transition-colors text-sm font-medium disabled:opacity-50"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeletingSeason(season)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-error-600/10 hover:bg-error-600/20 text-error-600 dark:text-error-400 transition-colors text-sm font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {showCreateModal && (
        <SeasonForm
          season={editingSeason}
          onClose={() => {
            setShowCreateModal(false);
            setEditingSeason(null);
          }}
          onSuccess={() => {
            setShowCreateModal(false);
            setEditingSeason(null);
            refetch();
          }}
        />
      )}

      {deletingSeason && (
        <DeleteConfirmationModal
          isOpen={true}
          onClose={() => setDeletingSeason(null)}
          onConfirm={handleDelete}
          itemName={deletingSeason.name}
          itemType="Season"
          warningMessage="All tiers, rewards, and user progress for this season will be affected."
          isSubmitting={isDeleting}
        />
      )}
    </>
  );
}
