import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/premium/stats - Get premium stats
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Premium Stats API] Fetching premium stats');
    
    const { data: stats, error } = await supabase
      .from('premium_stats')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    
    if (error) {
      console.error('[Premium Stats API] Stats fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch premium stats' }, { status: 500 });
    }
    
    // Transform to expected format (icon mapping will be handled on client side)
    const transformedStats = stats?.map((stat: any) => ({
      value: stat.stat_value,
      label: stat.stat_label,
      icon: stat.icon_name, // Return icon name, client will map to component
      iconName: stat.icon_name,
    })) || [];
    
    console.log('[Premium Stats API] Stats fetched successfully');
    return NextResponse.json({ stats: transformedStats });
  } catch (error) {
    console.error('[Premium Stats API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/premium/stats - Create premium stat (admin only)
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
      statKey, 
      statValue, 
      statLabel, 
      iconName, 
      sortOrder 
    } = body;
    
    if (!statKey || !statValue || !statLabel) {
      return NextResponse.json({ error: 'Stat key, value, and label are required' }, { status: 400 });
    }
    
    console.log('[Premium Stats API] Creating premium stat:', statKey);
    
    const { data: stat, error } = await supabase
      .from('premium_stats')
      .insert({
        stat_key: statKey,
        stat_value: statValue,
        stat_label: statLabel,
        icon_name: iconName,
        sort_order: sortOrder || 0,
        is_active: true,
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Premium Stats API] Stat creation error:', error);
      return NextResponse.json({ error: 'Failed to create premium stat' }, { status: 500 });
    }
    
    console.log('[Premium Stats API] Stat created successfully');
    return NextResponse.json({ stat });
  } catch (error) {
    console.error('[Premium Stats API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
