import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    console.log('[Battle Pass API] Simple API called!');
    
    // Return simple test data first
    return NextResponse.json({
      progress: {
        currentTier: 1,
        maxTier: 25,
        xpCurrent: 0,
        xpRequired: 100,
        isPremium: false,
      },
      rewards: [
        { id: 'test-1', tier: 1, name: 'Test Reward 1', type: 'free', premium: false, claimed: false, unlocked: true },
        { id: 'test-2', tier: 2, name: 'Test Reward 2', type: 'premium', premium: true, claimed: false, unlocked: false },
      ],
    });

    console.log('[Battle Pass API] User ID:', user.id);
    
    // Simple approach: get or create progress
    let { data: progress, error: progressError } = await supabase
      .from('battle_pass_progress')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()
    
    console.log('[Battle Pass API] Existing progress:', progress);
    console.log('[Battle Pass API] Progress error:', progressError);
    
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
        return NextResponse.json({ error: 'Failed to create progress' }, { status: 500 });
      }
      
      progress = newProgress;
      console.log('[Battle Pass API] New progress:', progress);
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
    
    console.log('[Battle Pass API] Raw rewards data:', rewardsData);
    
    // Use dashboard-style logic: mark lower tiers as claimed
    const currentTier = progress.current_tier || 1;
    const rewards = rewardsData?.map((reward: any) => ({
      id: reward.id,
      tier: reward.tier,
      name: reward.name,
      type: reward.type,
      premium: reward.premium,
      description: reward.description,
      iconUrl: reward.icon_url,
      // Dashboard-style logic
      claimed: reward.tier < currentTier,
      unlocked: reward.tier <= currentTier,
    })) || []
    
    console.log('[Battle Pass API] Processed rewards:', rewards);
    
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
