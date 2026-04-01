import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    console.log('[Battle Pass API] Real API called!');
    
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
    
    // Get or create progress
    let { data: progress, error: progressError } = await supabase
      .from('battle_pass_progress')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()
    
    console.log('[Battle Pass API] Existing progress:', progress);
    
    // Create progress if doesn't exist or fix tier 0
    if (!progress || progress.current_tier === 0) {
      console.log('[Battle Pass API] Creating/fixed progress for user:', user.id);
      
      const { data: newProgress, error: createError } = await supabase
        .from('battle_pass_progress')
        .upsert({
          user_id: user.id,
          current_tier: 1,
          max_tier: 25,
          xp_current: 0,
          xp_required: 100,
          is_premium: false,
        }, {
          onConflict: 'user_id'
        })
        .select()
        .maybeSingle();
      
      if (createError) {
        console.error('[Battle Pass API] Progress creation error:', createError);
      } else {
        progress = newProgress;
        console.log('[Battle Pass API] New progress:', progress);
      }
    }
    
    // Get all rewards from database
    const { data: rewardsData, error: rewardsError } = await supabase
      .from('battle_pass_rewards')
      .select('*')
      .order('tier', { ascending: true })
    
    if (rewardsError) {
      console.error('[Battle Pass API] Rewards error:', rewardsError);
      return NextResponse.json({ error: 'Failed to fetch rewards' }, { status: 500 });
    }
    
    // Get user's claimed rewards
    const { data: claimedRewards, error: claimedError } = await supabase
      .from('user_battle_pass_rewards')
      .select('reward_id')
      .eq('user_id', user.id)
    
    if (claimedError) {
      console.error('[Battle Pass API] Claimed rewards error:', claimedError);
    }
    
    const claimedRewardIds = new Set(claimedRewards?.map((r: any) => r.reward_id) || []);
    console.log('[Battle Pass API] Claimed reward IDs:', claimedRewardIds);
    
    console.log('[Battle Pass API] Raw rewards data:', rewardsData);
    
    // Use hybrid logic: database claims + dashboard unlock logic
    const currentTier = progress.current_tier || 1;
    const rewards = rewardsData?.map((reward: any) => {
      const isClaimed = claimedRewardIds.has(reward.id);
      const isUnlocked = reward.tier <= currentTier;
      
      return {
        id: reward.id,
        tier: reward.tier,
        name: reward.name,
        type: reward.type,
        premium: reward.premium,
        description: reward.description,
        iconUrl: reward.icon_url,
        claimed: isClaimed,
        unlocked: isUnlocked,
      };
    }) || []
    
    console.log('[Battle Pass API] Processed rewards count:', rewards.length);
    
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
    console.error('[Battle Pass API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
