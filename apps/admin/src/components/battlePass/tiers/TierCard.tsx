'use client';

import React from 'react';
import Image from 'next/image';
import { Lock, Check } from 'lucide-react';
import type { BattlePassTier } from '@/types/battlePass';

interface TierCardProps {
  tier: BattlePassTier;
  isUnlocked?: boolean;
  isClaimed?: boolean;
}

export function TierCard({ tier, isUnlocked = false, isClaimed = false }: TierCardProps) {
  return (
    <div
      className={`rounded-xl border p-4 transition-all ${
        isClaimed
          ? 'border-success-500/30 bg-success-50/50 dark:bg-success-900/10'
          : isUnlocked
          ? 'border-purple-500/30 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10'
          : 'border-border-color bg-surface-alt opacity-60'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
            {tier.tier}
          </div>
          <span className="text-sm font-semibold text-text-color">Tier {tier.tier}</span>
        </div>
        {isClaimed && <Check className="w-5 h-5 text-success-600" />}
        {!isUnlocked && !isClaimed && <Lock className="w-5 h-5 text-text-color-muted" />}
      </div>

      <div className="space-y-2">
        {tier.rewards.map((reward) => (
          <div
            key={reward.id}
            className={`rounded-lg p-2 ${
              reward.isPremium
                ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10'
                : 'bg-surface'
            }`}
          >
            <div className="flex items-center gap-2">
              {reward.iconUrl && (
                <div className="relative w-8 h-8 rounded flex-shrink-0">
                  <Image
                    src={reward.iconUrl}
                    alt={reward.name}
                    fill
                    className="object-contain"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-text-color truncate">{reward.name}</p>
                <p className="text-[10px] text-text-color-muted">
                  {reward.isPremium ? 'Premium' : 'Free'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border-color">
        <p className="text-xs text-text-color-secondary">
          {tier.xpRequired.toLocaleString()} XP Required
        </p>
      </div>
    </div>
  );
}
