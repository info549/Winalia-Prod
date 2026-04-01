'use client';

import React, { useState } from 'react';
import { X, TrendingUp, Crown, Calendar, Award } from 'lucide-react';
import { useUserProgressActions } from '@/hooks/battlePass/useUserProgressActions';
import { useToast } from '@/lib/toast';
import type { UserBattlePassProgress } from '@/types/battlePass';

interface UserProgressModalProps {
  user: UserBattlePassProgress;
  seasonId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function UserProgressModal({ user, seasonId, onClose, onSuccess }: UserProgressModalProps) {
  const { adjustXP, isAdjusting } = useUserProgressActions(seasonId);
  const { addToast } = useToast();
  const [xpAmount, setXpAmount] = useState('');
  const [xpReason, setXpReason] = useState('');

  const handleAdjustXP = (e: React.FormEvent) => {
    e.preventDefault();
    
    const amount = parseInt(xpAmount);
    if (isNaN(amount) || amount === 0) {
      addToast({ type: 'error', title: 'Invalid Amount', message: 'Please enter a valid XP amount' });
      return;
    }

    if (!xpReason.trim()) {
      addToast({ type: 'error', title: 'Reason Required', message: 'Please provide a reason for the adjustment' });
      return;
    }

    adjustXP({
      userId: user.userId,
      seasonId,
      amount,
      reason: xpReason,
      adminId: 'current-admin',
    }, {
      onSuccess: () => {
        addToast({ 
          type: 'success', 
          title: 'XP Adjusted', 
          message: `${amount > 0 ? 'Added' : 'Removed'} ${Math.abs(amount)} XP for ${user.userName}` 
        });
        setXpAmount('');
        setXpReason('');
        onSuccess();
      },
      onError: (error: any) => {
        addToast({ type: 'error', title: 'Adjustment Failed', message: error.message });
      },
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[999998] bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-border-color px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-text-color">{user.userName}</h3>
            <p className="text-sm text-text-color-secondary">{user.userEmail}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
          >
            <X className="w-5 h-5 text-text-color-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-purple-500" />
                <p className="text-xs text-text-color-muted">Current Tier</p>
              </div>
              <p className="text-2xl font-bold text-text-color">{user.currentTier}</p>
            </div>
            <div className="rounded-xl border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-blue-500" />
                <p className="text-xs text-text-color-muted">Current XP</p>
              </div>
              <p className="text-2xl font-bold text-text-color">{user.currentXp.toLocaleString()}</p>
            </div>
            <div className="rounded-xl border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-4 h-4 text-purple-500" />
                <p className="text-xs text-text-color-muted">Status</p>
              </div>
              <p className="text-lg font-bold text-text-color">
                {user.isPremium ? 'Premium' : 'Free'}
              </p>
            </div>
            <div className="rounded-xl border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-green-500" />
                <p className="text-xs text-text-color-muted">Rewards Claimed</p>
              </div>
              <p className="text-2xl font-bold text-text-color">{user.claimedRewards.length}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
            <h4 className="text-sm font-semibold text-text-color">Activity</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-text-color-secondary">Joined</span>
                <span className="text-text-color font-medium">{formatDate(user.createdAt)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-color-secondary">Last Active</span>
                <span className="text-text-color font-medium">{formatDate(user.lastActivityDate)}</span>
              </div>
              {user.purchaseDate && (
                <div className="flex items-center justify-between">
                  <span className="text-text-color-secondary">Premium Since</span>
                  <span className="text-text-color font-medium">{formatDate(user.purchaseDate)}</span>
                </div>
              )}
            </div>
          </div>

          {/* XP Adjustment */}
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <h4 className="text-sm font-semibold text-text-color mb-4">Adjust XP</h4>
            <form onSubmit={handleAdjustXP} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-color mb-2">
                  XP Amount
                </label>
                <input
                  type="number"
                  value={xpAmount}
                  onChange={(e) => setXpAmount(e.target.value)}
                  placeholder="Enter positive or negative amount"
                  className="w-full rounded-lg border border-border-color bg-surface-alt px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
                />
                <p className="text-xs text-text-color-muted mt-1">
                  Use positive numbers to add XP, negative to remove
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-color mb-2">
                  Reason
                </label>
                <textarea
                  value={xpReason}
                  onChange={(e) => setXpReason(e.target.value)}
                  rows={3}
                  placeholder="Explain why you're adjusting this user's XP..."
                  className="w-full rounded-lg border border-border-color bg-surface-alt px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isAdjusting}
                className="w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAdjusting ? 'Adjusting...' : 'Adjust XP'}
              </button>
            </form>
          </div>

          {/* Claimed Rewards Preview */}
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <h4 className="text-sm font-semibold text-text-color mb-3">Claimed Rewards</h4>
            {user.claimedRewards.length === 0 ? (
              <p className="text-sm text-text-color-secondary text-center py-4">
                No rewards claimed yet
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {user.claimedRewards.slice(0, 10).map((rewardId, idx) => (
                  <div
                    key={rewardId}
                    className="px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 text-xs font-medium text-text-color"
                  >
                    Reward #{idx + 1}
                  </div>
                ))}
                {user.claimedRewards.length > 10 && (
                  <div className="px-3 py-1.5 rounded-full bg-surface-alt text-xs font-medium text-text-color-muted">
                    +{user.claimedRewards.length - 10} more
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
