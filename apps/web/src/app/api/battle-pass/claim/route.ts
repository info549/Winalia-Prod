import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { addInventoryItem } from '@/lib/(app)/inventory/utils'

export async function POST(request: Request) {
  try {
    console.log('[Battle Pass Claim API] Claim called!');
    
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

    console.log('[Battle Pass Claim API] User ID:', user.id);
    console.log('[Battle Pass Claim API] Reward ID:', rewardId);

    // Get reward details
    const { data: reward, error: rewardError } = await supabase
      .from('battle_pass_rewards')
      .select('*')
      .eq('id', rewardId)
      .single()

    if (rewardError || !reward) {
      console.error('[Battle Pass Claim API] Reward not found:', rewardError);
      return NextResponse.json(
        { error: 'Reward not found' },
        { status: 404 }
      )
    }

    // Get user's progress
    const { data: progress, error: progressError } = await supabase
      .from('battle_pass_progress')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (progressError || !progress) {
      console.error('[Battle Pass Claim API] Progress not found:', progressError);
      return NextResponse.json(
        { error: 'Battle pass progress not found' },
        { status: 404 }
      )
    }

    console.log('[Battle Pass Claim API] User tier:', progress.current_tier);
    console.log('[Battle Pass Claim API] Reward tier:', reward.tier);

    // Check if user can claim (reward tier must be <= current tier)
    if (reward.tier > progress.current_tier) {
      console.log('[Battle Pass Claim API] Reward not unlocked yet');
      return NextResponse.json(
        { error: 'Reward not unlocked yet' },
        { status: 400 }
      )
    }

    // Check if already claimed
    const { data: existingClaim } = await supabase
      .from('user_battle_pass_rewards')
      .select('*')
      .eq('user_id', user.id)
      .eq('reward_id', rewardId)
      .maybeSingle()

    if (existingClaim) {
      console.log('[Battle Pass Claim API] Reward already claimed');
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
      console.error('[Battle Pass Claim API] Claim error:', claimError);
      return NextResponse.json(
        { error: 'Failed to claim reward' },
        { status: 500 }
      )
    }

    // Grant the actual reward based on reward type
    console.log('[Battle Pass Claim API] Granting reward:', reward.name);
    
    if (reward.name.toLowerCase().includes('snipe')) {
      // Extract number of snipes from reward name (e.g., "5 Snipes" -> 5)
      const snipeAmount = parseInt(reward.name.match(/\d+/)?.[0] || '1');
      console.log('[Battle Pass Claim API] Adding', snipeAmount, 'snipes to user');
      
      // First, let's check current balance before adding
      const { data: currentTransactions } = await supabase
        .from('wallet_transactions')
        .select('amount, transaction_type, currency_type, created_at')
        .eq('user_id', user.id)
        .eq('currency_type', 'snipes')
        .eq('transaction_type', 'credit')
        .eq('status', 'completed');
      
      console.log('[Battle Pass Claim API] Current snipe transactions before:', currentTransactions);
      const currentBalance = currentTransactions?.reduce((sum, t) => sum + t.amount, 0) || 0;
      console.log('[Battle Pass Claim API] Current snipe balance before:', currentBalance);
      
      // Add transaction to wallet_transactions table (not transactions table)
      const { data: newTransaction, error: transactionError } = await supabase
        .from('wallet_transactions')
        .insert({
          user_id: user.id,
          transaction_type: 'credit',
          amount: snipeAmount,
          balance_before: currentBalance,
          balance_after: currentBalance + snipeAmount,
          source: 'battle_pass_reward',
          reference_id: rewardId,
          currency_type: 'snipes',
          status: 'completed',
          metadata: {
            reward_name: reward.name,
            reward_tier: reward.tier,
            claimed_at: new Date().toISOString()
          }
        })
        .select()
        .single();
      
      console.log('[Battle Pass Claim API] New transaction created:', newTransaction);
      console.log('[Battle Pass Claim API] Transaction error:', transactionError);
      
      if (transactionError) {
        console.error('[Battle Pass Claim API] Transaction error:', transactionError);
        // Don't fail the claim, just log the error
      } else {
        console.log('[Battle Pass Claim API] Snipes granted successfully');
        
        // Verify the transaction was actually added
        const { data: verifyTransactions } = await supabase
          .from('wallet_transactions')
          .select('amount, transaction_type, currency_type, created_at')
          .eq('user_id', user.id)
          .eq('currency_type', 'snipes')
          .eq('transaction_type', 'credit')
          .eq('status', 'completed');
        
        console.log('[Battle Pass Claim API] All snipe transactions after:', verifyTransactions);
        const newBalance = verifyTransactions?.reduce((sum, t) => sum + t.amount, 0) || 0;
        console.log('[Battle Pass Claim API] New snipe balance after:', newBalance);
      }
    }
    
    // TODO: Add other reward types (Anti-Snipes, Stickers, etc.)
    
    // Handle non-snipe rewards by adding to inventory
    if (!reward.name.toLowerCase().includes('snipe')) {
      console.log('[Battle Pass Claim API] Adding non-snipe reward to inventory:', reward.name);
      
      // Try to find a matching shop item for this reward
      const { data: matchingShopItem } = await supabase
        .from('shop_items')
        .select('id')
        .ilike('title', `%${reward.name}%`)
        .eq('is_active', true)
        .maybeSingle();
      
      if (matchingShopItem) {
        const inventoryResult = await addInventoryItem(
          user.id, 
          matchingShopItem.id, 
          'battle_pass_reward'
        );
        
        if (inventoryResult.success) {
          console.log('[Battle Pass Claim API] Item added to inventory successfully');
        } else {
          console.error('[Battle Pass Claim API] Failed to add item to inventory:', inventoryResult.error);
        }
      } else {
        console.log('[Battle Pass Claim API] No matching shop item found for:', reward.name);
      }
    }

    console.log('[Battle Pass Claim API] Reward claimed successfully');
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Battle Pass Claim API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
