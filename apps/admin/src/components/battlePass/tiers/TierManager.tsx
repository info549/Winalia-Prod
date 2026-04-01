'use client';

import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useTiers } from '@/hooks/battlePass/useTiers';
import { useTierActions } from '@/hooks/battlePass/useTierActions';
import { TierCard } from './TierCard';
import { RewardEditor } from './RewardEditor'
import { useToast } from '@/lib/toast';
import type { BattlePassTier, BattlePassReward } from '@/types/battlePass';

interface TierManagerProps {
  seasonId: string;
  maxTier: number;
}

export function TierManager({ seasonId, maxTier }: TierManagerProps) {
  const { tiers, isLoading, error, refetch } = useTiers(seasonId);
  const { updateXpRequirement, deleteReward, isUpdating, isDeleting } = useTierActions(seasonId);
  const { addToast } = useToast();
  
  const [editingTierId, setEditingTierId] = useState<string | null>(null);
  const [editingXp, setEditingXp] = useState<number>(0);
  const [showRewardEditor, setShowRewardEditor] = useState(false);
  const [selectedTier, setSelectedTier] = useState<BattlePassTier | null>(null);
  const [editingReward, setEditingReward] = useState<BattlePassReward | null>(null);

  const handleEditXp = (tier: BattlePassTier) => {
    setEditingTierId(tier.id);
    setEditingXp(tier.xpRequired);
  };

  const handleSaveXp = (tierId: string) => {
    updateXpRequirement({ tierId, xpRequired: editingXp }, {
      onSuccess: () => {
        addToast({ type: 'success', title: 'XP Updated', message: 'XP requirement has been updated' });
        setEditingTierId(null);
        refetch();
      },
      onError: (error: any) => {
        addToast({ type: 'error', title: 'Update Failed', message: error.message });
      },
    });
  };

  const handleAddReward = (tier: BattlePassTier) => {
    setSelectedTier(tier);
    setEditingReward(null);
    setShowRewardEditor(true);
  };

  const handleEditReward = (tier: BattlePassTier, reward: BattlePassReward) => {
    setSelectedTier(tier);
    setEditingReward(reward);
    setShowRewardEditor(true);
  };

  const handleDeleteReward = (rewardId: string) => {
    if (!confirm('Are you sure you want to delete this reward?')) return;
    
    deleteReward(rewardId, {
      onSuccess: () => {
        addToast({ type: 'success', title: 'Reward Deleted', message: 'Reward has been removed' });
        refetch();
      },
      onError: (error: any) => {
        addToast({ type: 'error', title: 'Delete Failed', message: error.message });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-64 rounded-xl bg-surface-alt animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-error-500/20 bg-error-500/10 p-6 text-center">
        <p className="text-error-600 dark:text-error-400 font-medium">Failed to load tiers</p>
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
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <p className="text-sm text-text-color-secondary mb-1">Total Tiers</p>
            <p className="text-2xl font-bold text-text-color">{tiers.length}</p>
          </div>
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <p className="text-sm text-text-color-secondary mb-1">Free Rewards</p>
            <p className="text-2xl font-bold text-text-color">
              {tiers.reduce((acc, tier) => acc + tier.rewards.filter(r => !r.isPremium).length, 0)}
            </p>
          </div>
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <p className="text-sm text-text-color-secondary mb-1">Premium Rewards</p>
            <p className="text-2xl font-bold text-text-color">
              {tiers.reduce((acc, tier) => acc + tier.rewards.filter(r => r.isPremium).length, 0)}
            </p>
          </div>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="rounded-xl border border-border-color bg-surface p-4 hover:shadow-lg transition-all"
            >
              {/* Tier Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
                    {tier.tier}
                  </div>
                  <span className="text-sm font-semibold text-text-color">Tier {tier.tier}</span>
                </div>
              </div>

              {/* XP Requirement */}
              <div className="mb-3">
                {editingTierId === tier.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={editingXp}
                      onChange={(e) => setEditingXp(Number(e.target.value))}
                      className="flex-1 px-2 py-1 rounded border border-border-color bg-surface-alt text-sm text-text-color"
                      placeholder="XP Required"
                    />
                    <button
                      onClick={() => handleSaveXp(tier.id)}
                      disabled={isUpdating}
                      className="p-1 rounded hover:bg-success-600/10 text-success-600 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditingTierId(null)}
                      className="p-1 rounded hover:bg-error-600/10 text-error-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-color-secondary">
                      {tier.xpRequired.toLocaleString()} XP
                    </span>
                    <button
                      onClick={() => handleEditXp(tier)}
                      className="p-1 rounded hover:bg-surface-hover transition-colors"
                    >
                      <Edit2 className="w-3 h-3 text-text-color-secondary" />
                    </button>
                  </div>
                )}
              </div>

              {/* Rewards */}
              <div className="space-y-2 mb-3">
                {tier.rewards.length === 0 ? (
                  <p className="text-xs text-text-color-muted text-center py-4">No rewards yet</p>
                ) : (
                  tier.rewards.map((reward) => (
                    <div
                      key={reward.id}
                      className={`rounded-lg p-2 flex items-center justify-between ${
                        reward.isPremium
                          ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20'
                          : 'bg-surface-alt'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-text-color truncate">{reward.name}</p>
                        <p className="text-[10px] text-text-color-muted">
                          {reward.isPremium ? 'Premium' : 'Free'}
                          {reward.amount && ` • ${reward.amount}x`}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <button
                          onClick={() => handleEditReward(tier, reward)}
                          className="p-1 rounded hover:bg-surface-hover transition-colors"
                        >
                          <Edit2 className="w-3 h-3 text-text-color-secondary" />
                        </button>
                        <button
                          onClick={() => handleDeleteReward(reward.id)}
                          disabled={isDeleting}
                          className="p-1 rounded hover:bg-error-600/10 text-error-600 transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Add Reward Button */}
              <button
                onClick={() => handleAddReward(tier)}
                className="w-full py-2 rounded-lg border-2 border-dashed border-border-color text-text-color-secondary hover:border-brand-400 hover:text-brand-600 transition-colors text-xs font-medium flex items-center justify-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Add Reward
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Reward Editor Modal */}
      {showRewardEditor && selectedTier && (
        <RewardEditor
          tier={selectedTier}
          reward={editingReward}
          seasonId={seasonId}
          onClose={() => {
            setShowRewardEditor(false);
            setSelectedTier(null);
            setEditingReward(null);
          }}
          onSuccess={() => {
            setShowRewardEditor(false);
            setSelectedTier(null);
            setEditingReward(null);
            refetch();
          }}
        />
      )}
    </>
  );
}
