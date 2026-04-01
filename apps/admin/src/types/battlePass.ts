/**
 * Battle Pass Type Definitions
 * Comprehensive types for battle pass management in admin panel
 */

export type SeasonStatus = 'draft' | 'active' | 'scheduled' | 'ended';
export type RewardType = 
  | 'avatar' 
  | 'w-coins' 
  | 'snipes' 
  | 'anti-snipes' 
  | 'protect-streak' 
  | 'stickers' 
  | 'name-color' 
  | 'avatar-orbit' 
  | 'reset-stats' 
  | 'holographic-pseudo'
  | 'team-avatar';

export interface BattlePassSeason {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  price: number;
  status: SeasonStatus;
  maxTier: number;
  bannerUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BattlePassReward {
  id: string;
  tierId: string;
  name: string;
  type: RewardType;
  amount?: number;
  iconUrl?: string;
  isPremium: boolean;
  metadata?: Record<string, any>;
  order: number;
}

export interface BattlePassTier {
  id: string;
  seasonId: string;
  tier: number;
  xpRequired: number;
  rewards: BattlePassReward[];
  createdAt: string;
}

export interface UserBattlePassProgress {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  seasonId: string;
  currentTier: number;
  currentXp: number;
  isPremium: boolean;
  purchaseDate?: string;
  lastActivityDate: string;
  claimedRewards: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BattlePassAnalytics {
  seasonId: string;
  totalUsers: number;
  premiumUsers: number;
  freeUsers: number;
  totalRevenue: number;
  averageCompletion: number;
  averageTier: number;
  conversionRate: number;
  activeUsers7d: number;
  activeUsers30d: number;
  rewardClaimRate: Record<number, number>;
  tierDistribution: Record<number, number>;
  dailyEngagement: Array<{
    date: string;
    activeUsers: number;
    newPremium: number;
    rewardsClaimed: number;
  }>;
}

export interface RewardTypeConfig {
  type: RewardType;
  label: string;
  defaultIcon: string;
  description: string;
  supportsAmount: boolean;
  defaultAmount?: number;
}

export interface SeasonTemplate {
  id: string;
  name: string;
  description: string;
  tiers: Omit<BattlePassTier, 'id' | 'seasonId' | 'createdAt'>[];
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  entityType: 'season' | 'tier' | 'reward' | 'user-progress';
  entityId: string;
  changes: Record<string, any>;
  timestamp: string;
}

export interface XPAdjustment {
  userId: string;
  seasonId: string;
  amount: number;
  reason: string;
  adminId: string;
}

export interface BulkRewardImport {
  tier: number;
  rewards: Array<{
    name: string;
    type: RewardType;
    amount?: number;
    isPremium: boolean;
    iconUrl?: string;
  }>;
}

export interface SeasonStats {
  totalSeasons: number;
  activeSeasons: number;
  draftSeasons: number;
  endedSeasons: number;
  totalRevenue: number;
  totalUsers: number;
  averageCompletionRate: number;
}