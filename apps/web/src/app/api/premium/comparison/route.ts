import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/premium/comparison - Get comparison features
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Comparison API] Fetching comparison features');
    
    const { data: features, error } = await supabase
      .from('premium_comparison_features')
      .select('*')
      .eq('is_active', true)
      .order('category', { ascending: true })
      .order('sort_order', { ascending: true });
    
    if (error) {
      console.error('[Premium Comparison API] Features fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch comparison features' }, { status: 500 });
    }
    
    // Group by category
    const groupedFeatures = features?.reduce((acc: any, feature: any) => {
      if (!acc[feature.category]) {
        acc[feature.category] = [];
      }
      
      acc[feature.category].push({
        name: feature.feature_name,
        free: feature.free_available ? (feature.free_value || true) : false,
        plus: feature.plus_available ? (feature.plus_value || true) : false,
        premium: feature.premium_available ? (feature.premium_value || true) : false,
      });
      
      return acc;
    }, {}) || {};
    
    // Transform to expected format
    const transformedFeatures = Object.entries(groupedFeatures).map(([category, features]) => ({
      category,
      features: features as any[],
    }));
    
    console.log('[Premium Comparison API] Comparison features fetched successfully');
    return NextResponse.json({ features: transformedFeatures });
  } catch (error) {
    console.error('[Premium Comparison API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/premium/comparison - Create comparison feature (admin only)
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
      category, 
      featureName, 
      freeAvailable, 
      freeValue, 
      plusAvailable, 
      plusValue, 
      premiumAvailable, 
      premiumValue, 
      sortOrder 
    } = body;
    
    if (!category || !featureName) {
      return NextResponse.json({ error: 'Category and feature name are required' }, { status: 400 });
    }
    
    console.log('[Premium Comparison API] Creating comparison feature:', featureName);
    
    const { data: feature, error } = await supabase
      .from('premium_comparison_features')
      .insert({
        category: category,
        feature_name: featureName,
        free_available: freeAvailable || false,
        free_value: freeValue,
        plus_available: plusAvailable || false,
        plus_value: plusValue,
        premium_available: premiumAvailable || false,
        premium_value: premiumValue,
        sort_order: sortOrder || 0,
        is_active: true,
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Comparison API] Feature creation error:', error);
      return NextResponse.json({ error: 'Failed to create comparison feature' }, { status: 500 });
    }
    
    console.log('[Premium Comparison API] Feature created successfully');
    return NextResponse.json({ feature });
  } catch (error) {
    console.error('[Premium Comparison API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
