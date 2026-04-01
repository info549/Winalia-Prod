/**
 * Inventory Utilities
 * Helper functions for inventory management
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

/**
 * Add an item to user's inventory
 * Used for battle pass rewards, shop purchases, gifts, etc.
 */
export async function addInventoryItem(
  userId: string,
  shopItemId: string,
  source: string = 'system'
): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('[Inventory Utils] Adding item to inventory:', { userId, shopItemId, source });
    
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    // Check if user already has this item
    const { data: existingItem } = await supabase
      .from('user_inventory')
      .select('id')
      .eq('user_id', userId)
      .eq('item_id', shopItemId)
      .maybeSingle();
    
    if (existingItem) {
      console.log('[Inventory Utils] User already has this item');
      return { success: true }; // Already owned, not an error
    }
    
    // Add item to inventory
    const { error } = await supabase
      .from('user_inventory')
      .insert({
        user_id: userId,
        item_id: shopItemId,
        is_equipped: false,
      });
    
    if (error) {
      console.error('[Inventory Utils] Error adding item:', error);
      return { success: false, error: error.message };
    }
    
    console.log('[Inventory Utils] Item added successfully');
    return { success: true };
  } catch (error) {
    console.error('[Inventory Utils] Unexpected error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Add multiple items to user's inventory
 * Used for battle pass tier rewards with multiple items
 */
export async function addInventoryItems(
  userId: string,
  items: Array<{ shopItemId: string; source?: string }>
): Promise<{ success: boolean; errors?: string[] }> {
  const results = await Promise.allSettled(
    items.map(item => 
      addInventoryItem(userId, item.shopItemId, item.source || 'system')
    )
  );
  
  const errors = results
    .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
    .map(result => result.reason?.message || 'Unknown error');
  
  return {
    success: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined
  };
}

/**
 * Check if user has a specific item
 */
export async function hasInventoryItem(
  userId: string,
  shopItemId: string
): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data } = await supabase
      .from('user_inventory')
      .select('id')
      .eq('user_id', userId)
      .eq('item_id', shopItemId)
      .maybeSingle();
    
    return !!data;
  } catch (error) {
    console.error('[Inventory Utils] Error checking item:', error);
    return false;
  }
}

/**
 * Get user's equipped items by category
 */
export async function getEquippedItems(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data } = await supabase
      .from('user_inventory')
      .select(`
        id,
        shop_items (
          id,
          item_id,
          title,
          type,
          image_url,
          effect_type,
          effect_color,
          decoration_variant
        )
      `)
      .eq('user_id', userId)
      .eq('is_equipped', true);
    
    return data || [];
  } catch (error) {
    console.error('[Inventory Utils] Error getting equipped items:', error);
    return [];
  }
}
