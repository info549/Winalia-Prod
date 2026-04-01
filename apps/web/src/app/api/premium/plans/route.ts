import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/premium/plans - Get all premium plans
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Plans API] Fetching premium plans');
    
    const { data: plans, error } = await supabase
      .from('premium_plans')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    
    if (error) {
      console.error('[Premium Plans API] Plans fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch premium plans' }, { status: 500 });
    }
    
    // Transform to expected format
    const transformedPlans = plans?.map((plan: any) => ({
      id: plan.plan_id,
      name: plan.name,
      description: plan.description,
      priceWCoins: plan.price_wcoins,
      priceEur: plan.price_eur,
      buttonText: plan.plan_id === 'free' ? 'Current Plan' : 'Upgrade',
      buttonStyle: plan.plan_id === 'premium' ? 'gradient' : plan.plan_id === 'plus' ? 'default' : 'outline',
      icon: null, // Will be set in frontend
      iconColor: plan.plan_id === 'premium' ? 'text-winalia-rose' : plan.plan_id === 'plus' ? 'text-winalia-violet' : 'text-gray-500',
      popular: plan.popular,
      features: plan.features || [],
      featureLabel: plan.plan_id === 'free' ? 'Basic' : plan.plan_id === 'plus' ? 'Enhanced' : 'Ultimate',
      billingCycle: plan.billing_cycle,
    })) || [];
    
    console.log('[Premium Plans API] Plans fetched successfully');
    return NextResponse.json({ plans: transformedPlans });
  } catch (error) {
    console.error('[Premium Plans API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/premium/plans - Create new premium plan (admin only)
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }
    
    // TODO: Add admin check here
    
    const body = await request.json();
    const { 
      planId, 
      name, 
      description, 
      priceWCoins, 
      priceEur, 
      billingCycle, 
      features, 
      benefits, 
      popular 
    } = body;
    
    if (!planId || !name || !description) {
      return NextResponse.json({ error: 'Plan ID, name, and description are required' }, { status: 400 });
    }
    
    console.log('[Premium Plans API] Creating premium plan:', planId);
    
    const { data: plan, error } = await supabase
      .from('premium_plans')
      .insert({
        plan_id: planId,
        name: name,
        description: description,
        price_wcoins: priceWCoins || 0,
        price_eur: priceEur || 0.00,
        billing_cycle: billingCycle || 'monthly',
        features: features || [],
        benefits: benefits || [],
        popular: popular || false,
        is_active: true,
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Plans API] Plan creation error:', error);
      return NextResponse.json({ error: 'Failed to create premium plan' }, { status: 500 });
    }
    
    console.log('[Premium Plans API] Plan created successfully');
    return NextResponse.json({ plan });
  } catch (error) {
    console.error('[Premium Plans API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
