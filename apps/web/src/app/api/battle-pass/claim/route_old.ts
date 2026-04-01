import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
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

    const { rewardId } = await request.json()

    if (!rewardId) {
      return NextResponse.json(
        { error: 'Reward ID is required' },
        { status: 400 }
      )
    }

    // Get reward details to check if user can claim it
    const { data: reward, error: rewardError } = await supabase
      .from('battle_pass_rewards')
      .select('*')
      .eq('id', rewardId)
      .single()

    if (rewardError || !reward) {
      return NextResponse.json(
        { error: 'Reward not found' },
        { status: 404 }
      )
    }

    // Get user's battle pass progress
    const { data: progress, error: progressError } = await supabase
      .from('battle_pass_progress')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (progressError || !progress) {
      return NextResponse.json(
        { error: 'Battle pass progress not found' },
        { status: 404 }
      )
    }

    // Check if user meets requirements
    if (progress.current_tier < reward.tier) {
      return NextResponse.json(
        { error: 'Reward not unlocked yet' },
        { status: 400 }
      )
    }

    // Check if reward is already claimed
    const { data: existingClaim } = await supabase
      .from('user_battle_pass_rewards')
      .select('*')
      .eq('user_id', user.id)
      .eq('reward_id', rewardId)
      .maybeSingle()

    if (existingClaim) {
      return NextResponse.json(
        { error: 'Reward already claimed' },
        { status: 400 }
      )
    }

    // Claim the reward
    const { error: claimError } = await supabase
      .from('user_battle_pass_rewards')
      .insert({
        user_id: user.id,
        reward_id: rewardId,
        claimed_at: new Date().toISOString(),
      })

    if (claimError) {
      return NextResponse.json(
        { error: 'Failed to claim reward' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Battle Pass API] Claim error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
