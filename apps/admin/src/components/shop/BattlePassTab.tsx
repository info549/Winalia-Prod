'use client';

import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Eye, Trophy, Calendar, Gift, TrendingUp } from 'lucide-react';
import { ErrorBanner, SkeletonStatGrid } from '@/components/common';
import { BattlePassModal } from './BattlePassModal';
import { BattlePassPreview } from './BattlePassPreview';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { EnhancedBattlePassStats } from './EnhancedBattlePassStats';
import type { ShopProduct } from '@/types';

interface BattlePassTabProps {
  battlePasses: ShopProduct[];
  battlePassStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onSaveBattlePass: (battlePass: ShopProduct) => Promise<boolean>;
  onDeleteBattlePass: (id: string) => Promise<boolean>;
  isSubmitting: boolean;
}

export function BattlePassTab({
  battlePasses,
  battlePassStats,
  loading,
  error,
  onRefetch,
  onSaveBattlePass,
  onDeleteBattlePass,
  isSubmitting,
}: BattlePassTabProps) {
  const [selectedSeason, setSelectedSeason] = useState<any>(null);
  
  // Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingBattlePass, setEditingBattlePass] = useState<ShopProduct | null>(null);
  const [previewBattlePass, setPreviewBattlePass] = useState<ShopProduct | null>(null);
  const [deleteBattlePass, setDeleteBattlePass] = useState<ShopProduct | null>(null);

  const handleCreate = () => {
    setEditingBattlePass(null);
    setCreateModalOpen(true);
  };

  const handleEdit = (battlePass: ShopProduct) => {
    setEditingBattlePass(battlePass);
    setCreateModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteBattlePass) return;
    const success = await onDeleteBattlePass(deleteBattlePass.id);
    if (success) {
      setDeleteBattlePass(null);
    }
  };

  return (
    <div className="space-y-6">
      {error && <ErrorBanner message={error.message} onRetry={onRefetch} />}

      {/* Stats Grid */}
      {loading ? (
        <SkeletonStatGrid count={6} />
      ) : (
        <EnhancedBattlePassStats stats={battlePassStats} />
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-color">Battle Pass Management</h3>
          <p className="text-sm text-text-color-secondary mt-1">
            Manage battle pass seasons, rewards, and pricing
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Create Battle Pass
        </button>
      </div>

      {/* Current Season Card */}
      <div className="rounded-xl border border-border-color bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-text-color">Season 1 - Launch</h4>
              <p className="text-sm text-text-color-secondary">Current Active Season</p>
            </div>
          </div>
          <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300">
            Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4">
          <div className="rounded-lg bg-white dark:bg-gray-800/50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Gift className="w-4 h-4 text-purple-500" />
              <p className="text-xs text-text-color-muted">Total Rewards</p>
            </div>
            <p className="text-xl font-bold text-text-color">25</p>
          </div>
          <div className="rounded-lg bg-white dark:bg-gray-800/50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <p className="text-xs text-text-color-muted">Active Passes</p>
            </div>
            <p className="text-xl font-bold text-text-color">1,234</p>
          </div>
          <div className="rounded-lg bg-white dark:bg-gray-800/50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-blue-500" />
              <p className="text-xs text-text-color-muted">Days Left</p>
            </div>
            <p className="text-xl font-bold text-text-color">45</p>
          </div>
          <div className="rounded-lg bg-white dark:bg-gray-800/50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-4 h-4 text-yellow-500" />
              <p className="text-xs text-text-color-muted">Completion</p>
            </div>
            <p className="text-xl font-bold text-text-color">68%</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCreate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
          >
            <Pencil className="w-4 h-4" />
            Manage Season
          </button>
        </div>
      </div>

      {/* Season Management Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reward Tiers */}
        <div className="rounded-xl border border-border-color bg-surface p-5">
          <h4 className="text-sm font-semibold text-text-color mb-4 flex items-center gap-2">
            <Gift className="w-4 h-4 text-brand-500" />
            Reward Tiers
          </h4>
          <div className="space-y-3">
            {[1, 5, 10, 15, 20, 25].map(tier => (
              <div key={tier} className="flex items-center justify-between p-3 rounded-lg bg-surface-alt hover:bg-surface-hover transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                    {tier}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-color">Tier {tier} Reward</p>
                    <p className="text-xs text-text-color-muted">Avatar + 500 W-Coins</p>
                  </div>
                </div>
                <button className="p-1.5 rounded hover:bg-surface-hover transition-colors">
                  <Pencil className="w-4 h-4 text-text-color-secondary" />
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-3 py-2 rounded-lg border-2 border-dashed border-border-color text-text-color-secondary hover:border-brand-400 hover:text-brand-600 transition-colors text-sm font-medium">
            + Add Reward Tier
          </button>
        </div>

        {/* Season Schedule */}
        <div className="rounded-xl border border-border-color bg-surface p-5">
          <h4 className="text-sm font-semibold text-text-color mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-500" />
            Season Schedule
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-text-color-secondary mb-1">Season Name</label>
              <input
                type="text"
                defaultValue="Season 1 - Launch"
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-text-color-secondary mb-1">Start Date</label>
                <input
                  type="date"
                  defaultValue="2024-01-01"
                  className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-color-secondary mb-1">End Date</label>
                <input
                  type="date"
                  defaultValue="2024-03-31"
                  className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-color-secondary mb-1">Price (USD)</label>
              <input
                type="number"
                defaultValue="7.49"
                step="0.01"
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-color-secondary mb-1">Description</label>
              <textarea
                rows={3}
                defaultValue="Unlock 25 exclusive rewards including legendary avatars, W-Coins, and more!"
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none resize-none"
              />
            </div>
            <button className="w-full py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Previous Seasons */}
      <div className="rounded-xl border border-border-color bg-surface p-5">
        <h4 className="text-sm font-semibold text-text-color mb-4">Previous Seasons</h4>
        <div className="text-center py-8 text-sm text-text-color-secondary">
          No previous seasons yet. This will be your first battle pass season!
        </div>
      </div>
    </div>
  );
}
