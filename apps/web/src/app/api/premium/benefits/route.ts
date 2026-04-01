import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/premium/benefits - Get premium benefits by plan
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { searchParams } = new URL(request.url);
    const planId = searchParams.get('planId');
    
    console.log('[Premium Benefits API] Fetching benefits for plan:', planId);
    
    let query = supabase
      .from('premium_benefits')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    
    if (planId) {
      query = query.eq('plan_id', planId);
    }
    
    const { data: benefits, error } = await query;
    
    if (error) {
      console.error('[Premium Benefits API] Benefits fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch premium benefits' }, { status: 500 });
    }
    
    // Transform to expected format (icon mapping will be handled on client side)
    const transformedBenefits = benefits?.map((benefit: any) => ({
      icon: benefit.icon_name, // Return icon name, client will map to component
      label: benefit.title,
      description: benefit.description,
      type: benefit.benefit_type,
      value: benefit.value,
      planId: benefit.plan_id,
    })) || [];
    
    console.log('[Premium Benefits API] Benefits fetched successfully');
    return NextResponse.json({ benefits: transformedBenefits });
  } catch (error) {
    console.error('[Premium Benefits API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/premium/benefits - Create new premium benefit (admin only)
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
      benefitType, 
      title, 
      description, 
      iconName, 
      value, 
      sortOrder 
    } = body;
    
    if (!planId || !benefitType || !title) {
      return NextResponse.json({ error: 'Plan ID, benefit type, and title are required' }, { status: 400 });
    }
    
    console.log('[Premium Benefits API] Creating premium benefit:', title);
    
    const { data: benefit, error } = await supabase
      .from('premium_benefits')
      .insert({
        plan_id: planId,
        benefit_type: benefitType,
        title: title,
        description: description,
        icon_name: iconName,
        value: value,
        sort_order: sortOrder || 0,
        is_active: true,
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Benefits API] Benefit creation error:', error);
      return NextResponse.json({ error: 'Failed to create premium benefit' }, { status: 500 });
    }
    
    console.log('[Premium Benefits API] Benefit created successfully');
    return NextResponse.json({ benefit });
  } catch (error) {
    console.error('[Premium Benefits API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
