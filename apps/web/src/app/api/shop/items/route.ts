import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    console.log('[Shop Items API] Getting available shop items...');
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    // Get all active shop items
    const { data: shopItems, error: shopError } = await supabase
      .from('shop_items')
      .select('*')
      .eq('is_active', true)
      .eq('is_visible', true)
      .order('created_at', { ascending: false })
    
    if (shopError) {
      console.error('[Shop Items API] Shop items error:', shopError);
      return NextResponse.json({ error: 'Failed to fetch shop items' }, { status: 500 });
    }
    
    console.log('[Shop Items API] Found shop items:', shopItems?.length || 0);
    
    return NextResponse.json({
      items: shopItems || [],
      totalItems: shopItems?.length || 0
    });
  } catch (error) {
    console.error('[Shop Items API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
