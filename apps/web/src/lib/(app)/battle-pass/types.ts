/**
 * Battle Pass Types
 * Re-export from central types for consistency
 */

import type { BattlePassProgress, BattlePassReward } from '@/types/battlePass';

export type { BattlePassProgress, BattlePassReward };

export interface BattlePassData {
  progress: BattlePassProgress;
  rewards: BattlePassReward[];
}

export interface ClaimRewardRequest {
  userId: string;
  rewardId: string;
}

export interface ClaimRewardResponse {
  success: boolean;
  reward: BattlePassReward;
  newProgress: BattlePassProgress;
}