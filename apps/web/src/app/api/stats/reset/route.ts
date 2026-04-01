import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { resetUserStats } from '@/lib/(app)/stats/utils'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    console.log('[Stats Reset API] Processing stats reset...');
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.log('[Stats Reset API] No user found');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Verify user has a reset stats token (check inventory)
    const { data: inventoryItem } = await supabase
      .from('user_inventory')
      .select(`
        id,
        shop_items!inner (
          id,
          title,
          type
        )
      `)
      .eq('user_id', user.id)
      .ilike('shop_items.title', '%reset stats%')
      .eq('shop_items.type', 'token')
      .maybeSingle();
    
    if (!inventoryItem || !inventoryItem.shop_items) {
      console.log('[Stats Reset API] No reset stats token found');
      return NextResponse.json(
        { error: 'Reset Stats token required' },
        { status: 403 }
      )
    }

    console.log('[Stats Reset API] Reset stats token found:', (inventoryItem.shop_items as any).title);

    // Reset the user's stats
    const result = await resetUserStats(user.id);

    if (!result.success) {
      console.error('[Stats Reset API] Reset failed:', result.error);
      return NextResponse.json(
        { error: result.error || 'Failed to reset stats' },
        { status: 500 }
      )
    }

    // Remove the reset stats token from inventory
    const { error: deleteError } = await supabase
      .from('user_inventory')
      .delete()
      .eq('id', inventoryItem.id);
    
    if (deleteError) {
      console.error('[Stats Reset API] Failed to remove token:', deleteError);
      // Don't fail the operation, but log it
    }

    console.log('[Stats Reset API] Stats reset successfully');
    
    return NextResponse.json({
      success: true,
      message: 'All statistics have been reset successfully',
      data: {
        resetAt: new Date().toISOString(),
        tokenUsed: (inventoryItem.shop_items as any).title
      }
    });
  } catch (error) {
    console.error('[Stats Reset API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
