import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/premium/subscription - Get current user's subscription
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Premium Subscription API] Fetching subscription for user:', user.id);
    
    // Get user's current subscription
    const { data: subscription, error } = await supabase
      .from('user_subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Subscription API] Subscription fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch subscription' }, { status: 500 });
    }
    
    // If no active subscription, return free plan
    if (!subscription) {
      return NextResponse.json({ 
        subscription: {
          planId: 'free',
          status: 'active',
          expiresAt: null,
          autoRenew: false,
        }
      });
    }
    
    // Get plan details
    const { data: plan, error: planError } = await supabase
      .from('premium_plans')
      .select('*')
      .eq('plan_id', subscription.plan_id)
      .maybeSingle();
    
    if (planError) {
      console.error('[Premium Subscription API] Plan fetch error:', planError);
      return NextResponse.json({ error: 'Failed to fetch plan details' }, { status: 500 });
    }
    
    const transformedSubscription = {
      id: subscription.id,
      planId: subscription.plan_id,
      planName: plan?.name || 'Unknown',
      status: subscription.status,
      billingCycle: subscription.billing_cycle,
      currency: subscription.currency,
      pricePaid: subscription.price_paid,
      paymentMethod: subscription.payment_method,
      startedAt: subscription.started_at,
      expiresAt: subscription.expires_at,
      cancelledAt: subscription.cancelled_at,
      autoRenew: subscription.auto_renew,
      features: plan?.features || [],
      benefits: plan?.benefits || [],
    };
    
    console.log('[Premium Subscription API] Subscription fetched successfully');
    return NextResponse.json({ subscription: transformedSubscription });
  } catch (error) {
    console.error('[Premium Subscription API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/premium/subscription - Create or update subscription
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { 
      planId, 
      billingCycle, 
      currency, 
      paymentMethod, 
      paymentId 
    } = body;
    
    if (!planId || !billingCycle || !currency) {
      return NextResponse.json({ error: 'Plan ID, billing cycle, and currency are required' }, { status: 400 });
    }
    
    console.log('[Premium Subscription API] Creating subscription for user:', user.id, 'plan:', planId);
    
    // Get plan details
    const { data: plan, error: planError } = await supabase
      .from('premium_plans')
      .select('*')
      .eq('plan_id', planId)
      .eq('is_active', true)
      .maybeSingle();
    
    if (planError || !plan) {
      console.error('[Premium Subscription API] Plan fetch error:', planError);
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }
    
    // Calculate price based on currency
    const price = currency === 'wcoins' ? plan.price_wcoins : plan.price_eur;
    
    // Check if user has enough W-Coins (if paying with W-Coins)
    if (currency === 'wcoins') {
      const { data: wallet, error: walletError } = await supabase
        .from('wallets')
        .select('wcoins_balance')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (walletError || !wallet) {
        return NextResponse.json({ error: 'Wallet not found' }, { status: 400 });
      }
      
      if (wallet.wcoins_balance < price) {
        return NextResponse.json({ error: 'Insufficient W-Coins balance' }, { status: 400 });
      }
      
      // Deduct W-Coins
      const { error: deductError } = await supabase
        .from('wallets')
        .update({
          wcoins_balance: wallet.wcoins_balance - price,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id);
      
      if (deductError) {
        console.error('[Premium Subscription API] W-Coins deduction error:', deductError);
        return NextResponse.json({ error: 'Failed to process payment' }, { status: 500 });
      }
      
      // Record transaction
      await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: 'purchase',
          amount: -price,
          currency: 'WCOINS',
          description: `Premium subscription: ${plan.name}`,
          status: 'completed',
          created_at: new Date().toISOString(),
        });
    }
    
    // Calculate expiry date
    const now = new Date();
    const expiresAt = new Date(now);
    if (billingCycle === 'monthly') {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    } else if (billingCycle === 'yearly') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    }
    
    // Create or update subscription
    const { data: subscription, error } = await supabase
      .from('user_subscriptions')
      .upsert({
        user_id: user.id,
        plan_id: planId,
        status: 'active',
        billing_cycle: billingCycle,
        currency: currency,
        price_paid: price,
        payment_method: paymentMethod,
        payment_id: paymentId,
        expires_at: expiresAt.toISOString(),
        auto_renew: true,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Subscription API] Subscription creation error:', error);
      return NextResponse.json({ error: 'Failed to create subscription' }, { status: 500 });
    }
    
    // Record in subscription history
    await supabase
      .from('subscription_history')
      .insert({
        user_id: user.id,
        subscription_id: subscription.id,
        plan_id: planId,
        action: 'created',
        billing_cycle: billingCycle,
        currency: currency,
        amount: price,
        payment_method: paymentMethod,
        payment_id: paymentId,
        status: 'completed',
        processed_at: new Date().toISOString(),
      });
    
    // Update battle pass premium status if applicable
    if (planId !== 'free') {
      await supabase
        .from('battle_pass_progress')
        .update({
          is_premium: true,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id);
    }
    
    const transformedSubscription = {
      id: subscription.id,
      planId: subscription.plan_id,
      planName: plan.name,
      status: subscription.status,
      billingCycle: subscription.billing_cycle,
      currency: subscription.currency,
      pricePaid: subscription.price_paid,
      paymentMethod: subscription.payment_method,
      startedAt: subscription.started_at,
      expiresAt: subscription.expires_at,
      autoRenew: subscription.auto_renew,
      features: plan.features,
      benefits: plan.benefits,
    };
    
    console.log('[Premium Subscription API] Subscription created successfully');
    return NextResponse.json({ subscription: transformedSubscription });
  } catch (error) {
    console.error('[Premium Subscription API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/premium/subscription - Update subscription (cancel, renew, etc.)
export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { action } = body; // 'cancel', 'renew', 'upgrade', 'downgrade'
    
    if (!action) {
      return NextResponse.json({ error: 'Action is required' }, { status: 400 });
    }
    
    console.log('[Premium Subscription API] Updating subscription for user:', user.id, 'action:', action);
    
    // Get current subscription
    const { data: currentSub, error: currentError } = await supabase
      .from('user_subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
    
    if (currentError) {
      console.error('[Premium Subscription API] Current subscription fetch error:', currentError);
      return NextResponse.json({ error: 'Failed to fetch current subscription' }, { status: 500 });
    }
    
    let updateData: any = {};
    let historyAction = '';
    
    switch (action) {
      case 'cancel':
        updateData = {
          status: 'cancelled',
          cancelled_at: new Date().toISOString(),
          auto_renew: false,
          updated_at: new Date().toISOString(),
        };
        historyAction = 'cancelled';
        break;
        
      case 'renew':
        if (!currentSub) {
          return NextResponse.json({ error: 'No active subscription to renew' }, { status: 400 });
        }
        
        // Calculate new expiry date
        const now = new Date();
        const currentExpiry = new Date(currentSub.expires_at);
        const newExpiry = new Date(currentExpiry > now ? currentExpiry : now);
        
        if (currentSub.billing_cycle === 'monthly') {
          newExpiry.setMonth(newExpiry.getMonth() + 1);
        } else if (currentSub.billing_cycle === 'yearly') {
          newExpiry.setFullYear(newExpiry.getFullYear() + 1);
        }
        
        updateData = {
          status: 'active',
          expires_at: newExpiry.toISOString(),
          updated_at: new Date().toISOString(),
        };
        historyAction = 'renewed';
        break;
        
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
    
    // Update subscription
    const { data: subscription, error } = await supabase
      .from('user_subscriptions')
      .update(updateData)
      .eq('user_id', user.id)
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Subscription API] Subscription update error:', error);
      return NextResponse.json({ error: 'Failed to update subscription' }, { status: 500 });
    }
    
    // Record in subscription history
    if (currentSub) {
      await supabase
        .from('subscription_history')
        .insert({
          user_id: user.id,
          subscription_id: currentSub.id,
          plan_id: currentSub.plan_id,
          action: historyAction,
          billing_cycle: currentSub.billing_cycle,
          currency: currentSub.currency,
          amount: currentSub.price_paid,
          payment_method: currentSub.payment_method,
          payment_id: currentSub.payment_id,
          status: 'completed',
          processed_at: new Date().toISOString(),
        });
    }
    
    console.log('[Premium Subscription API] Subscription updated successfully');
    return NextResponse.json({ subscription });
  } catch (error) {
    console.error('[Premium Subscription API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
