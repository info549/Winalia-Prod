import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    console.log('[Battle Pass API] User ID:', user.id);
    
    // Fetch user's battle pass progress
    const { data: progressData, error: progressError } = await supabase
      .from('battle_pass_progress')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()
    
    console.log('[Battle Pass API] Progress data:', progressData);
    console.log('[Battle Pass API] Progress error:', progressError);
    
    if (progressError) {
      console.error('[Battle Pass API] Progress fetch error:', progressError)
    }
    
    // Fetch all battle pass rewards
    const { data: rewardsData, error: rewardsError } = await supabase
      .from('battle_pass_rewards')
      .select('*')
      .order('tier', { ascending: true })
    
    if (rewardsError) {
      console.error('[Battle Pass API] Rewards fetch error:', rewardsError)
    }
    
    // Get user's claimed rewards
    const { data: claimedRewards, error: claimedError } = await supabase
      .from('user_battle_pass_rewards')
      .select('reward_id')
      .eq('user_id', user.id)
    
    if (claimedError) {
      console.error('[Battle Pass API] Claimed rewards fetch error:', claimedError)
    }
    
    const claimedRewardIds = new Set(claimedRewards?.map((r: any) => r.reward_id) || []);
    
    // Build progress object
    let progress = progressData;
    
    // Fix invalid tier 0
    if (progress && progress.current_tier === 0) {
      console.log('[Battle Pass API] Fixing invalid tier 0 for user:', user.id);
      
      // Force clear claimed rewards for tier 0 users
      console.log('[Battle Pass API] Force clearing claimed rewards for tier 0 user');
      
      // Direct database cleanup
      const { error: cleanupError } = await supabase
        .from('user_battle_pass_rewards')
        .delete()
        .eq('user_id', user.id);
      
      if (cleanupError) {
        console.error('[Battle Pass API] Database cleanup error:', cleanupError);
      } else {
        console.log('[Battle Pass API] Database cleanup successful');
      }
      
      claimedRewardIds.clear();
      
      const { data: updatedProgress, error: updateError } = await supabase
        .from('battle_pass_progress')
        .update({
          current_tier: 1,
          xp_current: 0,
          xp_required: 100,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id)
        .select()
        .maybeSingle();
      
      if (updateError) {
        console.error('[Battle Pass API] Progress update error:', updateError);
      } else {
        progress = updatedProgress;
        console.log('[Battle Pass API] Updated progress:', updatedProgress);
      }
    }
    
    if (!progress) {
      console.log('[Battle Pass API] Creating new progress record for user:', user.id);
      
      // Create progress record if it doesn't exist
      const { data: newProgress, error: createError } = await supabase
        .from('battle_pass_progress')
        .insert({
          user_id: user.id,
          current_tier: 1,
          max_tier: 25,
          xp_current: 0,
          xp_required: 100,
          is_premium: false,
        })
        .select()
        .maybeSingle();
      
      console.log('[Battle Pass API] New progress result:', newProgress);
      console.log('[Battle Pass API] Creation error:', createError);
      
      if (createError) {
        console.error('[Battle Pass API] Progress creation error:', createError);
      } else {
        progress = newProgress;
      }
    }
    
    // Fallback to default if creation failed
    if (!progress) {
      console.log('[Battle Pass API] Using fallback progress for user:', user.id);
      progress = {
        user_id: user.id,
        current_tier: 1, // Start at tier 1, not 0
        max_tier: 25,
        xp_current: 0,
        xp_required: 100,
        is_premium: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    
    console.log('[Battle Pass API] Final progress object:', progress);
    console.log('[Battle Pass API] Current tier value:', progress.current_tier);
    console.log('[Battle Pass API] Claimed reward IDs:', claimedRewardIds);
    console.log('[Battle Pass API] Current tier:', progress.current_tier);
    
    // Process rewards with claimed status
    const rewards = rewardsData?.map((reward: any) => {
      const isClaimed = claimedRewardIds.has(reward.id);
      const isUnlocked = progress.current_tier >= reward.tier;
      
      console.log(`[Battle Pass API] Reward ${reward.tier}:`, {
        name: reward.name,
        claimed: isClaimed,
        unlocked: isUnlocked,
        tier: reward.tier,
        currentTier: progress.current_tier
      });
      
      return {
        ...reward,
        claimed: isClaimed,
        unlocked: isUnlocked,
      };
    }) || []

    const response = {
      progress: {
        currentTier: progress.current_tier,
        maxTier: progress.max_tier,
        xpCurrent: progress.xp_current,
        xpRequired: progress.xp_required,
        isPremium: progress.is_premium,
      },
      rewards,
    };
    
    console.log('[Battle Pass API] Final response:', response);
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('[Battle Pass API] Get error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
