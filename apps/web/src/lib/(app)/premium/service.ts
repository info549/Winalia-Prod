/**
 * Premium Service Layer - Updated for auth.users
 * Comprehensive backend logic for premium subscriptions and management
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export type PremiumSubscription = {
  id: string;
  planId: string;
  planName: string;
  status: 'active' | 'cancelled' | 'expired' | 'suspended';
  billingCycle: 'monthly' | 'yearly';
  currency: 'eur' | 'wcoins';
  pricePaid: number;
  paymentMethod?: string;
  paymentId?: string;
  startedAt: string;
  expiresAt: string;
  cancelledAt?: string;
  autoRenew: boolean;
  features: string[];
  benefits: any[];
};

export type PremiumPlan = {
  id: string;
  name: string;
  description: string;
  priceWCoins: number;
  priceEur: number;
  billingCycle: string;
  features: string[];
  benefits: any[];
  popular: boolean;
  sortOrder: number;
};

export type PremiumUsage = {
  benefitType: string;
  usageCount: number;
  usageLimit?: number;
  periodStart: string;
  periodEnd: string;
};

/**
 * Get user's current premium subscription
 */
export async function getUserPremiumSubscription(userId: string): Promise<PremiumSubscription | null> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Service] Fetching subscription for user:', userId);
    
    // Get user's current subscription
    const { data: subscription, error } = await supabase
      .from('user_subscriptions')
      .select(`
        *,
        premium_plans (
          name,
          features,
          benefits
        )
      `)
      .eq('user_id', userId)
      .eq('status', 'active')
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Service] Subscription fetch error:', error);
      throw new Error('Failed to fetch subscription');
    }
    
    if (!subscription) {
      return null;
    }
    
    const transformedSubscription: PremiumSubscription = {
      id: subscription.id,
      planId: subscription.plan_id,
      planName: subscription.premium_plans?.name || 'Unknown',
      status: subscription.status,
      billingCycle: subscription.billing_cycle,
      currency: subscription.currency,
      pricePaid: subscription.price_paid,
      paymentMethod: subscription.payment_method,
      paymentId: subscription.payment_id,
      startedAt: subscription.started_at,
      expiresAt: subscription.expires_at,
      cancelledAt: subscription.cancelled_at,
      autoRenew: subscription.auto_renew,
      features: subscription.premium_plans?.features || [],
      benefits: subscription.premium_plans?.benefits || [],
    };
    
    console.log('[Premium Service] Subscription fetched successfully');
    return transformedSubscription;
  } catch (error) {
    console.error('[Premium Service] Error fetching subscription:', error);
    throw error;
  }
}

/**
 * Create premium subscription
 */
export async function createPremiumSubscription(
  userId: string,
  params: {
    planId: string;
    billingCycle: 'monthly' | 'yearly';
    currency: 'eur' | 'wcoins';
    paymentMethod?: string;
    paymentId?: string;
  }
): Promise<PremiumSubscription> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Service] Creating subscription for user:', userId, 'plan:', params.planId);
    
    // Get plan details
    const { data: plan, error: planError } = await supabase
      .from('premium_plans')
      .select('*')
      .eq('plan_id', params.planId)
      .eq('is_active', true)
      .maybeSingle();
    
    if (planError || !plan) {
      console.error('[Premium Service] Plan fetch error:', planError);
      throw new Error('Invalid plan');
    }
    
    // Calculate price based on currency
    const price = params.currency === 'wcoins' ? plan.price_wcoins : plan.price_eur;
    
    // Check if user has enough W-Coins (if paying with W-Coins)
    if (params.currency === 'wcoins') {
      const { data: wallet, error: walletError } = await supabase
        .from('wallets')
        .select('wcoins_balance')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (walletError || !wallet) {
        throw new Error('Wallet not found');
      }
      
      if (wallet.wcoins_balance < price) {
        throw new Error('Insufficient W-Coins balance');
      }
      
      // Deduct W-Coins
      const { error: deductError } = await supabase
        .from('wallets')
        .update({
          wcoins_balance: wallet.wcoins_balance - price,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId);
      
      if (deductError) {
        throw new Error('Failed to process payment');
      }
      
      // Record transaction
      await supabase
        .from('transactions')
        .insert({
          user_id: userId,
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
    if (params.billingCycle === 'monthly') {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    } else if (params.billingCycle === 'yearly') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    }
    
    // Create or update subscription
    const { data: subscription, error } = await supabase
      .from('user_subscriptions')
      .upsert({
        user_id: userId,
        plan_id: params.planId,
        status: 'active',
        billing_cycle: params.billingCycle,
        currency: params.currency,
        price_paid: price,
        payment_method: params.paymentMethod,
        payment_id: params.paymentId,
        expires_at: expiresAt.toISOString(),
        auto_renew: true,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id'
      })
      .select(`
        *,
        premium_plans (
          name,
          features,
          benefits
        )
      `)
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Service] Subscription creation error:', error);
      throw new Error('Failed to create subscription');
    }
    
    // Record in subscription history
    await supabase
      .from('subscription_history')
      .insert({
        user_id: userId,
        subscription_id: subscription.id,
        plan_id: params.planId,
        action: 'created',
        billing_cycle: params.billingCycle,
        currency: params.currency,
        amount: price,
        payment_method: params.paymentMethod,
        payment_id: params.paymentId,
        status: 'completed',
        processed_at: new Date().toISOString(),
      });
    
    // Update battle pass premium status if applicable
    if (params.planId !== 'free') {
      // Try to update battle pass, but don't fail if table doesn't exist
      try {
        await supabase
          .from('battle_pass_progress')
          .update({
            is_premium: true,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', userId);
      } catch (bpError) {
        console.log('[Premium Service] Battle pass update skipped (table may not exist)');
      }
    }
    
    const transformedSubscription: PremiumSubscription = {
      id: subscription.id,
      planId: subscription.plan_id,
      planName: subscription.premium_plans?.name || plan.name,
      status: subscription.status,
      billingCycle: subscription.billing_cycle,
      currency: subscription.currency,
      pricePaid: subscription.price_paid,
      paymentMethod: subscription.payment_method,
      paymentId: subscription.payment_id,
      startedAt: subscription.started_at,
      expiresAt: subscription.expires_at,
      autoRenew: subscription.auto_renew,
      features: subscription.premium_plans?.features || plan.features,
      benefits: subscription.premium_plans?.benefits || plan.benefits,
    };
    
    console.log('[Premium Service] Subscription created successfully');
    return transformedSubscription;
  } catch (error) {
    console.error('[Premium Service] Error creating subscription:', error);
    throw error;
  }
}

/**
 * Update premium subscription (cancel, renew, etc.)
 */
export async function updatePremiumSubscription(
  userId: string,
  action: 'cancel' | 'renew' | 'upgrade' | 'downgrade',
  newPlanId?: string
): Promise<PremiumSubscription> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Service] Updating subscription for user:', userId, 'action:', action);
    
    // Get current subscription
    const { data: currentSub, error: currentError } = await supabase
      .from('user_subscriptions')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (currentError) {
      console.error('[Premium Service] Current subscription fetch error:', currentError);
      throw new Error('Failed to fetch current subscription');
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
          throw new Error('No active subscription to renew');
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
        
      case 'upgrade':
      case 'downgrade':
        if (!newPlanId) {
          throw new Error('New plan ID is required for upgrade/downgrade');
        }
        
        // Get new plan details
        const { data: newPlan, error: planError } = await supabase
          .from('premium_plans')
          .select('*')
          .eq('plan_id', newPlanId)
          .eq('is_active', true)
          .maybeSingle();
        
        if (planError || !newPlan) {
          throw new Error('Invalid new plan');
        }
        
        // Calculate price difference and process payment if needed
        const currentPrice = currentSub?.price_paid || 0;
        const newPrice = newPlan.price_eur; // Always use EUR for upgrades/downgrades
        
        if (newPrice > currentPrice) {
          // Process additional payment
          // TODO: Implement payment processing
        }
        
        updateData = {
          plan_id: newPlanId,
          price_paid: newPrice,
          updated_at: new Date().toISOString(),
        };
        historyAction = action;
        break;
        
      default:
        throw new Error('Invalid action');
    }
    
    // Update subscription
    const { data: subscription, error } = await supabase
      .from('user_subscriptions')
      .update(updateData)
      .eq('user_id', userId)
      .select(`
        *,
        premium_plans (
          name,
          features,
          benefits
        )
      `)
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Service] Subscription update error:', error);
      throw new Error('Failed to update subscription');
    }
    
    // Record in subscription history
    if (currentSub) {
      await supabase
        .from('subscription_history')
        .insert({
          user_id: userId,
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
    
    // Update battle pass premium status if cancelling
    if (action === 'cancel') {
      try {
        await supabase
          .from('battle_pass_progress')
          .update({
            is_premium: false,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', userId);
      } catch (bpError) {
        console.log('[Premium Service] Battle pass update skipped (table may not exist)');
      }
    }
    
    const transformedSubscription: PremiumSubscription = {
      id: subscription.id,
      planId: subscription.plan_id,
      planName: subscription.premium_plans?.name || 'Unknown',
      status: subscription.status,
      billingCycle: subscription.billing_cycle,
      currency: subscription.currency,
      pricePaid: subscription.price_paid,
      paymentMethod: subscription.payment_method,
      paymentId: subscription.payment_id,
      startedAt: subscription.started_at,
      expiresAt: subscription.expires_at,
      cancelledAt: subscription.cancelled_at,
      autoRenew: subscription.auto_renew,
      features: subscription.premium_plans?.features || [],
      benefits: subscription.premium_plans?.benefits || [],
    };
    
    console.log('[Premium Service] Subscription updated successfully');
    return transformedSubscription;
  } catch (error) {
    console.error('[Premium Service] Error updating subscription:', error);
    throw error;
  }
}

/**
 * Get premium usage statistics
 */
export async function getPremiumUsage(userId: string): Promise<PremiumUsage[]> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Service] Fetching premium usage for user:', userId);
    
    const { data: usage, error } = await supabase
      .from('premium_usage')
      .select('*')
      .eq('user_id', userId)
      .order('period_start', { ascending: false });
    
    if (error) {
      console.error('[Premium Service] Usage fetch error:', error);
      throw new Error('Failed to fetch premium usage');
    }
    
    const transformedUsage: PremiumUsage[] = usage?.map((item: any) => ({
      benefitType: item.benefit_type,
      usageCount: item.usage_count,
      usageLimit: item.usage_limit,
      periodStart: item.period_start,
      periodEnd: item.period_end,
    })) || [];
    
    console.log('[Premium Service] Usage fetched successfully');
    return transformedUsage;
  } catch (error) {
    console.error('[Premium Service] Error fetching usage:', error);
    throw error;
  }
}

/**
 * Track premium usage
 */
export async function trackPremiumUsage(
  userId: string,
  benefitType: string,
  increment: number = 1
): Promise<void> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Service] Tracking premium usage for user:', userId, 'benefit:', benefitType);
    
    const today = new Date();
    const periodStart = new Date(today.getFullYear(), today.getMonth(), 1); // Start of month
    const periodEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0); // End of month
    
    // Update or insert usage record
    const { error } = await supabase
      .from('premium_usage')
      .upsert({
        user_id: userId,
        benefit_type: benefitType,
        usage_count: supabase.rpc('increment', { 
          current_value: 'usage_count', 
          increment: increment 
        }),
        period_start: periodStart.toISOString(),
        period_end: periodEnd.toISOString(),
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id,benefit_type,period_start'
      });
    
    if (error) {
      console.error('[Premium Service] Usage tracking error:', error);
      throw new Error('Failed to track usage');
    }
    
    console.log('[Premium Service] Usage tracked successfully');
  } catch (error) {
    console.error('[Premium Service] Error tracking usage:', error);
    throw error;
  }
}

/**
 * Check if user has premium access to a specific feature
 */
export async function hasPremiumAccess(
  userId: string,
  feature: string
): Promise<boolean> {
  try {
    const subscription = await getUserPremiumSubscription(userId);
    
    if (!subscription) {
      return false;
    }
    
    // Check if feature is included in plan
    return subscription.features.includes(feature);
  } catch (error) {
    console.error('[Premium Service] Error checking premium access:', error);
    return false;
  }
}

/**
 * Get all available premium plans
 */
export async function getPremiumPlans(): Promise<PremiumPlan[]> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Service] Fetching premium plans');
    
    const { data: plans, error } = await supabase
      .from('premium_plans')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    
    if (error) {
      console.error('[Premium Service] Plans fetch error:', error);
      throw new Error('Failed to fetch premium plans');
    }
    
    const transformedPlans: PremiumPlan[] = plans?.map((plan: any) => ({
      id: plan.plan_id,
      name: plan.name,
      description: plan.description,
      priceWCoins: plan.price_wcoins,
      priceEur: plan.price_eur,
      billingCycle: plan.billing_cycle,
      features: plan.features || [],
      benefits: plan.benefits || [],
      popular: plan.popular,
      sortOrder: plan.sort_order,
    })) || [];
    
    console.log('[Premium Service] Plans fetched successfully');
    return transformedPlans;
  } catch (error) {
    console.error('[Premium Service] Error fetching plans:', error);
    throw error;
  }
}
