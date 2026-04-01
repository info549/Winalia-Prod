/**
 * Battle Pass Service
 * API functions for battle pass operations with Supabase
 */

import type { BattlePassData, ClaimRewardRequest, ClaimRewardResponse } from './types';
import type { BattlePassProgress, BattlePassReward } from '@/types/battlePass';

export type { BattlePassData, ClaimRewardRequest, ClaimRewardResponse } from './types';

/**
 * Fetch battle pass data for a user
 * Gets progress from battle_pass_progress and rewards from battle_pass_rewards
 */
export async function getBattlePassData(userId: string, supabase: any): Promise<BattlePassData> {
  
  // Fetch user's battle pass progress
  const { data: progressData, error: progressError } = await supabase
    .from('battle_pass_progress')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  
  if (progressError) {
    console.error('[BattlePass] Progress fetch error:', progressError);
  }
  
  // Fetch all battle pass rewards
  const { data: rewardsData, error: rewardsError } = await supabase
    .from('battle_pass_rewards')
    .select('*')
    .order('tier', { ascending: true });
  
  if (rewardsError) {
    console.error('[BattlePass] Rewards fetch error:', rewardsError);
  }
  
  // Get user's claimed rewards
  const { data: claimedRewards, error: claimedError } = await supabase
    .from('user_battle_pass_rewards')
    .select('reward_id')
    .eq('user_id', userId);
  
  if (claimedError) {
    console.error('[BattlePass] Claimed rewards fetch error:', claimedError);
  }
  
  const claimedRewardIds = new Set(claimedRewards?.map((r: any) => r.reward_id) || []);
  
  // Build progress object
  const progress: BattlePassProgress = {
    currentTier: progressData?.current_tier || 1,
    maxTier: 25,
    xpCurrent: progressData?.xp_current || 0,
    xpRequired: progressData?.xp_required || 1000,
    isPremium: progressData?.is_premium || false,
  };
  
  // Build rewards array with claimed/unlocked status
  const rewards: BattlePassReward[] = (rewardsData || []).map((reward: any) => ({
    id: reward.id,
    tier: reward.tier,
    name: reward.name,
    type: reward.type,
    premium: reward.premium,
    claimed: claimedRewardIds.has(reward.id),
    unlocked: reward.tier <= progress.currentTier,
    iconUrl: reward.icon_url,
    variant: reward.variant,
    amount: reward.amount,
  }));
  
  // Fallback to mock data if no data found (first time user)
  if (!progressData && !rewardsData?.length) {
    return getMockBattlePassData();
  }
  
  return { progress, rewards };
}

/**
 * Claim a battle pass reward
 */
export async function claimReward(supabase: any, request: ClaimRewardRequest): Promise<ClaimRewardResponse> {
  
  // Get current user progress
  const { data: progressData } = await supabase
    .from('battle_pass_progress')
    .select('*')
    .eq('user_id', request.userId)
    .maybeSingle();
  
  // Get the reward being claimed
  const { data: rewardData } = await supabase
    .from('battle_pass_rewards')
    .select('*')
    .eq('id', request.rewardId)
    .single();
  
  if (!rewardData) {
    throw new Error('Reward not found');
  }
  
  // Check if user has reached this tier
  if (rewardData.tier > (progressData?.current_tier || 0)) {
    throw new Error('Tier not yet unlocked');
  }
  
  // Check if already claimed
  const { data: existingClaim } = await supabase
    .from('user_battle_pass_rewards')
    .select('*')
    .eq('user_id', request.userId)
    .eq('reward_id', request.rewardId)
    .maybeSingle();
  
  if (existingClaim) {
    throw new Error('Reward already claimed');
  }
  
  // Record the claim
  const { error: claimError } = await supabase
    .from('user_battle_pass_rewards')
    .insert({
      user_id: request.userId,
      reward_id: request.rewardId,
      claimed_at: new Date().toISOString(),
    });
  
  if (claimError) {
    console.error('[BattlePass] Claim error:', claimError);
    throw new Error('Failed to claim reward');
  }
  
  // Build the claimed reward object
  const reward: BattlePassReward = {
    id: rewardData.id,
    tier: rewardData.tier,
    name: rewardData.name,
    type: rewardData.type,
    premium: rewardData.premium,
    claimed: true,
    unlocked: true,
    iconUrl: rewardData.icon_url,
    variant: rewardData.variant,
    amount: rewardData.amount,
  };
  
  const newProgress: BattlePassProgress = {
    currentTier: progressData?.current_tier || 1,
    maxTier: 25,
    xpCurrent: progressData?.xp_current || 0,
    xpRequired: progressData?.xp_required || 1000,
    isPremium: progressData?.is_premium || false,
  };
  
  return {
    success: true,
    reward,
    newProgress,
  };
}

/**
 * Purchase Battle Pass
 */
export async function purchaseBattlePass(supabase: any, userId: string, price: number) {
  
  const { data, error } = await supabase.rpc('purchase_battle_pass', {
    p_user_id: userId,
    p_price: price,
  });
  
  if (error) {
    throw error;
  }
  
  const result = data?.[0];
  if (!result.success) {
    throw new Error(result.message);
  }
  
  return result;
}

/**
 * Check if user owns Battle Pass
 */
export async function getUserBattlePass(supabase: any, userId: string) {
  
  const { data, error } = await supabase
    .from('battle_pass_ownership')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .single();
  
  if (error && error.code !== 'PGRST116') { // Not found error
    throw error;
  }
  
  return data;
}

/**
 * Mock data for first-time users or when no data exists
 */
function getMockBattlePassData(): BattlePassData {
  const progress: BattlePassProgress = {
    currentTier: 1,
    maxTier: 25,
    xpCurrent: 0,
    xpRequired: 1000,
    isPremium: false,
  };

  const rewards: BattlePassReward[] = [
    { id: '1', tier: 1, name: '5 Snipes', type: 'free', claimed: false, premium: false, unlocked: true },
    { id: '2', tier: 2, name: '1 Avatar', type: 'premium', claimed: false, premium: true, unlocked: false, iconUrl: '/Avatars/Battle Pass/Tier 2.png' },
    { id: '3', tier: 3, name: '1 Anti-Snipes', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '4', tier: 4, name: '1', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '5', tier: 5, name: '1 Stickers', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '6', tier: 6, name: '1 Protect Streak', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '7', tier: 7, name: '5 Snipes', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '8', tier: 8, name: '0,50', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '9', tier: 9, name: '2 Anti-Snipes', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '10', tier: 10, name: '1 Avatar', type: 'premium', claimed: false, premium: true, unlocked: false, iconUrl: '/Avatars/Battle Pass/Tier 10.png' },
    { id: '11', tier: 11, name: '1 Stickers', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '12', tier: 12, name: '1 Reset Stats', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '13', tier: 13, name: '1 Protect Streak', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '14', tier: 14, name: '1 Avatar Orbit', type: 'premium', claimed: false, premium: true, unlocked: false, variant: 'decoration' },
    { id: '15', tier: 15, name: '1 Team Avatar', type: 'free', claimed: false, premium: false, unlocked: false, iconUrl: '/Avatars/Battle Pass/Tier 14 Team avatar.png' },
    { id: '16', tier: 16, name: 'Holographic Pseudo', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '17', tier: 17, name: '1 Protect Streak', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '18', tier: 18, name: '10 Snipes', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '19', tier: 19, name: 'Violet Name Color', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '20', tier: 20, name: '1', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '21', tier: 21, name: '0,50', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '22', tier: 22, name: '1 Avatar', type: 'premium', claimed: false, premium: true, unlocked: false, iconUrl: '/Avatars/Battle Pass/Tier 22.png' },
    { id: '23', tier: 23, name: '15 Snipes', type: 'free', claimed: false, premium: false, unlocked: false },
    { id: '24', tier: 24, name: '5 Anti-Snipes', type: 'premium', claimed: false, premium: true, unlocked: false },
    { id: '25', tier: 25, name: '1 Avatar', type: 'free', claimed: false, premium: false, unlocked: false, iconUrl: '/Avatars/Battle Pass/Tier 25.png' },
  ];

  return { progress, rewards };
}