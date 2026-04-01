/**
 * Battle Pass Types
 * Shared types for battle pass progress, rewards, and user state
 */

export interface BattlePassReward {
  id: string;
  tier: number;
  name: string;
  type: 'free' | 'premium';
  iconUrl?: string;
  premium: boolean;
  unlocked: boolean;
  claimed: boolean;
  amount?: number;
  variant?: string;
}

export interface BattlePassProgress {
  currentTier: number;
  maxTier: number;
  xpCurrent: number;
  xpRequired: number;
  isPremium: boolean;
}