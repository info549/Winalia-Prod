'use client';

import React from 'react';
import { Trophy, TrendingUp, DollarSign, Calendar, Edit2, Users, Gift, Clock } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface BattlePassPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

export function BattlePassPreview({ isOpen, onClose, product, onEdit }: BattlePassPreviewProps) {
  if (!product) return null;

  const battlePassData = product as any;
  const rewardTiers = battlePassData.rewardTiers || [];
  const seasonNumber = battlePassData.seasonNumber || 1;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Battle Pass Preview"
      size="xl"
      footer={
        <div className="flex items-center justify-end gap-3 w-full">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors"
          >
            Close
          </button>
          {onEdit && (
            <button
              onClick={() => {
                onClose();
                onEdit();
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Battle Pass
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Battle Pass Header */}
        <div className="flex flex-col items-center">
          <div className="w-full rounded-2xl border-2 border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-8 shadow-lg">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-4 shadow-lg">
                <Trophy className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold text-purple-900 dark:text-purple-100 mb-2">
                Season {seasonNumber}
              </h3>
              <h4 className="text-xl font-semibold text-purple-700 dark:text-purple-300 mb-3">
                {product.title}
              </h4>
              {product.description && (
                <p className="text-sm text-purple-600 dark:text-purple-400 max-w-md mx-auto">
                  {product.description}
                </p>
              )}
            </div>

            {/* Season Dates */}
            {(battlePassData.startDate || battlePassData.endDate) && (
              <div className="mt-6 flex items-center justify-center gap-6 text-sm">
                {battlePassData.startDate && (
                  <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                    <Calendar className="w-4 h-4" />
                    <span>Starts: {new Date(battlePassData.startDate).toLocaleDateString()}</span>
                  </div>
                )}
                {battlePassData.endDate && (
                  <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                    <Clock className="w-4 h-4" />
                    <span>Ends: {new Date(battlePassData.endDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4 text-success-600" />
              <span className="text-xs font-medium text-text-color-secondary">Price</span>
            </div>
            <p className="text-lg font-bold text-text-color">{product.priceCoins.toLocaleString()} W-C</p>
          </div>

          <div className="rounded-lg border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-brand-600" />
              <span className="text-xs font-medium text-text-color-secondary">Purchases</span>
            </div>
            <p className="text-lg font-bold text-text-color">{product.salesCount.toLocaleString()}</p>
          </div>

          <div className="rounded-lg border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-medium text-text-color-secondary">Active Passes</span>
            </div>
            <p className="text-lg font-bold text-text-color">{product.ownershipCount.toLocaleString()}</p>
          </div>

          <div className="rounded-lg border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <Gift className="w-4 h-4 text-purple-600" />
              <span className="text-xs font-medium text-text-color-secondary">Rewards</span>
            </div>
            <p className="text-lg font-bold text-text-color">{rewardTiers.length}</p>
          </div>
        </div>

        {/* Reward Tiers */}
        {rewardTiers.length > 0 && (
          <div className="rounded-lg border border-border-color bg-surface-hover p-4">
            <h4 className="text-sm font-semibold text-text-color mb-3 flex items-center gap-2">
              <Gift className="w-4 h-4 text-purple-600" />
              Reward Tiers ({rewardTiers.length})
            </h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {rewardTiers.map((tier: any, index: number) => (
                <div key={tier.id || index} className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-border-color">
                  <div className="flex items-center justify-center w-8 h-8 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-600 text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-color truncate">
                      {tier.rewardName || 'Unnamed Reward'}
                    </p>
                    <p className="text-xs text-text-color-muted capitalize">
                      {tier.rewardType || 'Unknown Type'}
                    </p>
                  </div>
                  {tier.isPremium && (
                    <span className="px-2 py-1 text-xs font-semibold rounded bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300">
                      Premium
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Details */}
        <div className="rounded-lg border border-border-color bg-surface-hover p-4">
          <h4 className="text-sm font-semibold text-text-color mb-3">Details</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-color-secondary">Product ID:</span>
              <span className="text-text-color font-mono">{product.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-color-secondary">Type:</span>
              <span className="text-text-color">Battle Pass</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-color-secondary">Season:</span>
              <span className="text-text-color font-semibold">Season {seasonNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-color-secondary">Status:</span>
              <span className="text-text-color capitalize">{product.status}</span>
            </div>
            {product.collection && (
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Collection:</span>
                <span className="text-text-color">{product.collection}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-text-color-secondary">Created:</span>
              <span className="text-text-color">
                {new Date(product.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-color-secondary">Last Updated:</span>
              <span className="text-text-color">
                {new Date(product.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
