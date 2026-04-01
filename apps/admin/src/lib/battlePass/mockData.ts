/**
 * Mock Data Service for Battle Pass
 * Generates realistic mock data for development and testing
 */

import type {
  BattlePassSeason,
  BattlePassTier,
  BattlePassReward,
  UserBattlePassProgress,
  BattlePassAnalytics,
  RewardTypeConfig,
  SeasonTemplate,
  AuditLogEntry,
  RewardType,
} from '@/types/battlePass';

// Reward Type Configurations
export const REWARD_TYPE_CONFIGS: RewardTypeConfig[] = [
  {
    type: 'avatar',
    label: 'Avatar',
    defaultIcon: '/Avatars/Battle Pass/default.png',
    description: 'Profile avatar image',
    supportsAmount: false,
  },
  {
    type: 'w-coins',
    label: 'W-Coins',
    defaultIcon: '/Icons & Currencies/PNG/W-Coins-icon.png',
    description: 'Premium currency',
    supportsAmount: true,
    defaultAmount: 100,
  },
  {
    type: 'snipes',
    label: 'Snipes',
    defaultIcon: '/Icons & Currencies/PNG/Snipe.png',
    description: 'Snipe power-ups',
    supportsAmount: true,
    defaultAmount: 5,
  },
  {
    type: 'anti-snipes',
    label: 'Anti-Snipes',
    defaultIcon: '/Icons & Currencies/PNG/Anti Snipe.png',
    description: 'Anti-snipe protection',
    supportsAmount: true,
    defaultAmount: 1,
  },
  {
    type: 'protect-streak',
    label: 'Protect Streak',
    defaultIcon: '/Icons & Currencies/PNG/Protect Streak.png',
    description: 'Streak protection',
    supportsAmount: true,
    defaultAmount: 1,
  },
  {
    type: 'stickers',
    label: 'Stickers',
    defaultIcon: '/Icons & Currencies/PNG/Snipe.png',
    description: 'Chat stickers',
    supportsAmount: true,
    defaultAmount: 1,
  },
  {
    type: 'name-color',
    label: 'Name Color',
    defaultIcon: '/Icons & Currencies/PNG/Change Username.png',
    description: 'Custom name color',
    supportsAmount: false,
  },
  {
    type: 'avatar-orbit',
    label: 'Avatar Orbit',
    defaultIcon: '/Icons & Currencies/PNG/W-Coins-icon.png',
    description: 'Avatar decoration',
    supportsAmount: false,
  },
  {
    type: 'reset-stats',
    label: 'Reset Stats',
    defaultIcon: '/Icons & Currencies/PNG/Reset Stats.png',
    description: 'Reset player statistics',
    supportsAmount: true,
    defaultAmount: 1,
  },
  {
    type: 'holographic-pseudo',
    label: 'Holographic Pseudo',
    defaultIcon: '/Icons & Currencies/PNG/Change Username.png',
    description: 'Holographic username effect',
    supportsAmount: false,
  },
  {
    type: 'team-avatar',
    label: 'Team Avatar',
    defaultIcon: '/Avatars/Battle Pass/Tier 14 Team avatar.png',
    description: 'Team profile avatar',
    supportsAmount: false,
  },
];

// Generate mock seasons
export function generateMockSeasons(): BattlePassSeason[] {
  const now = new Date();
  const seasons: BattlePassSeason[] = [
    {
      id: 'season-1',
      name: 'Season 1 - Launch',
      description: 'Unlock 25 exclusive rewards including legendary avatars, W-Coins, and more!',
      startDate: new Date(now.getFullYear(), now.getMonth() - 2, 1).toISOString(),
      endDate: new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString(),
      price: 7.49,
      status: 'active',
      maxTier: 25,
      bannerUrl: '/banners/season-1.png',
      createdAt: new Date(now.getFullYear(), now.getMonth() - 3, 1).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'season-2',
      name: 'Season 2 - Summer Vibes',
      description: 'Beach-themed rewards with exclusive summer avatars and bonuses!',
      startDate: new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString(),
      endDate: new Date(now.getFullYear(), now.getMonth() + 4, 0).toISOString(),
      price: 7.99,
      status: 'scheduled',
      maxTier: 30,
      bannerUrl: '/banners/season-2.png',
      createdAt: new Date(now.getFullYear(), now.getMonth() - 1, 15).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'season-0',
      name: 'Beta Season',
      description: 'Our first test season with limited rewards.',
      startDate: new Date(now.getFullYear(), now.getMonth() - 5, 1).toISOString(),
      endDate: new Date(now.getFullYear(), now.getMonth() - 3, 0).toISOString(),
      price: 4.99,
      status: 'ended',
      maxTier: 20,
      createdAt: new Date(now.getFullYear(), now.getMonth() - 6, 1).toISOString(),
      updatedAt: new Date(now.getFullYear(), now.getMonth() - 3, 1).toISOString(),
    },
  ];

  return seasons;
}

// Generate mock tiers for a season
export function generateMockTiers(seasonId: string, maxTier: number = 25): BattlePassTier[] {
  const tiers: BattlePassTier[] = [];
  
  const tierRewards: Array<{ 
    free: { type: RewardType; name: string; amount?: number; iconUrl?: string }; 
    premium: { type: RewardType; name: string; amount?: number; iconUrl?: string } 
  }> = [
    { free: { type: 'snipes', name: '5 Snipes', amount: 5 }, premium: { type: 'avatar', name: 'Tier 2 Avatar', iconUrl: '/Avatars/Battle Pass/Tier 2.png' } },
    { free: { type: 'anti-snipes', name: '1 Anti-Snipe', amount: 1 }, premium: { type: 'w-coins', name: '1 W-Coin', amount: 1 } },
    { free: { type: 'stickers', name: '1 Sticker Pack', amount: 1 }, premium: { type: 'protect-streak', name: '1 Protect Streak', amount: 1 } },
    { free: { type: 'snipes', name: '5 Snipes', amount: 5 }, premium: { type: 'w-coins', name: '0.5 W-Coins', amount: 0.5 } },
    { free: { type: 'anti-snipes', name: '2 Anti-Snipes', amount: 2 }, premium: { type: 'avatar', name: 'Tier 10 Avatar', iconUrl: '/Avatars/Battle Pass/Tier 10.png' } },
    { free: { type: 'stickers', name: '1 Sticker Pack', amount: 1 }, premium: { type: 'reset-stats', name: '1 Reset Stats', amount: 1 } },
    { free: { type: 'protect-streak', name: '1 Protect Streak', amount: 1 }, premium: { type: 'avatar-orbit', name: '1 Avatar Orbit' } },
    { free: { type: 'team-avatar', name: '1 Team Avatar', iconUrl: '/Avatars/Battle Pass/Tier 14 Team avatar.png' }, premium: { type: 'holographic-pseudo', name: 'Holographic Pseudo' } },
    { free: { type: 'protect-streak', name: '1 Protect Streak', amount: 1 }, premium: { type: 'snipes', name: '10 Snipes', amount: 10 } },
    { free: { type: 'name-color', name: 'Violet Name Color' }, premium: { type: 'w-coins', name: '1 W-Coin', amount: 1 } },
    { free: { type: 'w-coins', name: '0.5 W-Coins', amount: 0.5 }, premium: { type: 'avatar', name: 'Tier 22 Avatar', iconUrl: '/Avatars/Battle Pass/Tier 22.png' } },
    { free: { type: 'snipes', name: '15 Snipes', amount: 15 }, premium: { type: 'anti-snipes', name: '5 Anti-Snipes', amount: 5 } },
    { free: { type: 'avatar', name: 'Tier 25 Avatar', iconUrl: '/Avatars/Battle Pass/Tier 25.png' }, premium: { type: 'w-coins', name: '2 W-Coins', amount: 2 } },
  ];

  for (let i = 1; i <= maxTier; i++) {
    const rewardSet = tierRewards[(i - 1) % tierRewards.length];
    const xpRequired = Math.floor(500 + (i - 1) * 200 + Math.pow(i - 1, 1.5) * 50);
    
    const freeReward: BattlePassReward = {
      id: `reward-free-${seasonId}-${i}`,
      tierId: `tier-${seasonId}-${i}`,
      name: rewardSet.free.name,
      type: rewardSet.free.type,
      amount: rewardSet.free.amount,
      iconUrl: rewardSet.free.iconUrl || REWARD_TYPE_CONFIGS.find(c => c.type === rewardSet.free.type)?.defaultIcon,
      isPremium: false,
      order: 0,
    };

    const premiumReward: BattlePassReward = {
      id: `reward-premium-${seasonId}-${i}`,
      tierId: `tier-${seasonId}-${i}`,
      name: rewardSet.premium.name,
      type: rewardSet.premium.type,
      amount: rewardSet.premium.amount,
      iconUrl: rewardSet.premium.iconUrl || REWARD_TYPE_CONFIGS.find(c => c.type === rewardSet.premium.type)?.defaultIcon,
      isPremium: true,
      order: 1,
    };

    tiers.push({
      id: `tier-${seasonId}-${i}`,
      seasonId,
      tier: i,
      xpRequired,
      rewards: [freeReward, premiumReward],
      createdAt: new Date().toISOString(),
    });
  }

  return tiers;
}

// Generate mock user progress
export function generateMockUserProgress(seasonId: string, count: number = 1000): UserBattlePassProgress[] {
  const users: UserBattlePassProgress[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const isPremium = Math.random() > 0.65;
    const currentTier = Math.floor(Math.random() * 25) + 1;
    const currentXp = Math.floor(Math.random() * 1000);
    const claimedCount = Math.floor(currentTier * (isPremium ? 2 : 1) * (0.7 + Math.random() * 0.3));
    
    users.push({
      id: `progress-${seasonId}-${i}`,
      userId: `user-${i}`,
      userName: `Player${i.toString().padStart(4, '0')}`,
      userEmail: `player${i}@winalia.com`,
      seasonId,
      currentTier,
      currentXp,
      isPremium,
      purchaseDate: isPremium ? new Date(now.getTime() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString() : undefined,
      lastActivityDate: new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      claimedRewards: Array.from({ length: claimedCount }, (_, idx) => `reward-${idx}`),
      createdAt: new Date(now.getTime() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  return users;
}

// Generate mock analytics
export function generateMockAnalytics(seasonId: string): BattlePassAnalytics {
  const totalUsers = 1234;
  const premiumUsers = 432;
  const freeUsers = totalUsers - premiumUsers;

  const tierDistribution: Record<number, number> = {};
  for (let i = 1; i <= 25; i++) {
    tierDistribution[i] = Math.floor(Math.random() * 100) + 20;
  }

  const rewardClaimRate: Record<number, number> = {};
  for (let i = 1; i <= 25; i++) {
    rewardClaimRate[i] = Math.random() * 0.4 + 0.6;
  }

  const dailyEngagement = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    activeUsers: Math.floor(Math.random() * 300) + 200,
    newPremium: Math.floor(Math.random() * 20) + 5,
    rewardsClaimed: Math.floor(Math.random() * 500) + 300,
  }));

  return {
    seasonId,
    totalUsers,
    premiumUsers,
    freeUsers,
    totalRevenue: premiumUsers * 7.49,
    averageCompletion: 0.68,
    averageTier: 16.5,
    conversionRate: premiumUsers / totalUsers,
    activeUsers7d: 856,
    activeUsers30d: 1123,
    rewardClaimRate,
    tierDistribution,
    dailyEngagement,
  };
}

// Generate mock templates
export function generateMockTemplates(): SeasonTemplate[] {
  return [
    {
      id: 'template-1',
      name: 'Standard 25 Tier Season',
      description: 'Balanced progression with mixed rewards',
      tiers: generateMockTiers('template', 25).map(({ id, seasonId, createdAt, ...tier }) => tier),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'template-2',
      name: 'Premium Heavy Season',
      description: 'More premium rewards to encourage purchases',
      tiers: generateMockTiers('template', 25).map(({ id, seasonId, createdAt, ...tier }) => tier),
      createdAt: new Date().toISOString(),
    },
  ];
}

// Generate mock audit log
export function generateMockAuditLog(count: number = 50): AuditLogEntry[] {
  const actions = [
    'Created season',
    'Updated season',
    'Activated season',
    'Ended season',
    'Added tier',
    'Updated tier',
    'Deleted tier',
    'Added reward',
    'Updated reward',
    'Deleted reward',
    'Adjusted user XP',
    'Granted premium access',
  ];

  const admins = [
    { id: 'admin-1', name: 'Admin User' },
    { id: 'admin-2', name: 'Super Admin' },
    { id: 'admin-3', name: 'Moderator' },
  ];

  return Array.from({ length: count }, (_, i) => {
    const admin = admins[Math.floor(Math.random() * admins.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    return {
      id: `audit-${i}`,
      adminId: admin.id,
      adminName: admin.name,
      action,
      entityType: ['season', 'tier', 'reward', 'user-progress'][Math.floor(Math.random() * 4)] as any,
      entityId: `entity-${i}`,
      changes: {
        before: { value: 'old' },
        after: { value: 'new' },
      },
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
  });
}

// Export all mock data
export const mockData = {
  seasons: generateMockSeasons(),
  getTiers: (seasonId: string, maxTier: number = 25) => generateMockTiers(seasonId, maxTier),
  getUserProgress: (seasonId: string, count: number = 1000) => generateMockUserProgress(seasonId, count),
  getAnalytics: (seasonId: string) => generateMockAnalytics(seasonId),
  templates: generateMockTemplates(),
  auditLog: generateMockAuditLog(),
  rewardTypes: REWARD_TYPE_CONFIGS,
};