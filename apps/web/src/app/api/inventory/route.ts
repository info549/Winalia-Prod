import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET() {
  try {
    console.log('[Inventory API] Getting user inventory...');
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.log('[Inventory API] No user found');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    console.log('[Inventory API] User ID:', user.id);
    
    // Get user's inventory items with shop item details
    const { data: inventoryItems, error: inventoryError } = await supabase
      .from('user_inventory')
      .select(`
        id,
        purchased_at,
        is_equipped,
        shop_items (
          id,
          item_id,
          title,
          type,
          price_coins,
          image_url,
          description,
          rarity,
          color_hex,
          effect_type,
          effect_color,
          decoration_variant,
          tag,
          is_active,
          is_visible,
          created_at,
          updated_at
        )
      `)
      .eq('user_id', user.id)
      .eq('shop_items.is_active', true)
      .order('purchased_at', { ascending: false })
    
    if (inventoryError) {
      console.error('[Inventory API] Inventory error:', inventoryError);
      return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 });
    }
    
    console.log('[Inventory API] Raw inventory items:', inventoryItems);
    
    // Transform the data to match InventoryItem interface
    const items = inventoryItems?.map((item: any) => {
      const shopItem = item.shop_items;
      return {
        id: item.id,
        name: shopItem.title,
        description: shopItem.description || '',
        category: mapShopTypeToInventoryCategory(shopItem.type),
        quantity: 1, // Each inventory entry represents one item
        rarity: mapShopRarityToInventoryRarity(shopItem.rarity),
        iconImage: shopItem.image_url,
        imageUrl: shopItem.image_url,
        source: 'Shop Purchase',
        usable: isUsableItem(shopItem.type),
        dateAcquired: item.purchased_at,
        equipped: item.is_equipped,
        shopItemId: shopItem.id,
        shopItemIdString: shopItem.item_id,
        effectType: shopItem.effect_type,
        effectColor: shopItem.effect_color,
        decorationVariant: shopItem.decoration_variant,
        tag: shopItem.tag,
      };
    }) || []
    
    console.log('[Inventory API] Processed items:', items);
    
    const response = {
      items,
      totalItems: items.length,
      debug: {
        userId: user.id,
        rawItems: inventoryItems,
        processedCount: items.length
      }
    };
    
    console.log('[Inventory API] Final response:', response);
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('[Inventory API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Helper functions to map between shop types and inventory types
function mapShopTypeToInventoryCategory(shopType: string): 'token' | 'cosmetic' | 'avatar' | 'decoration' {
  switch (shopType) {
    case 'token': return 'token';
    case 'avatar': 
    case 'team_avatar': return 'avatar';
    case 'name_color': 
    case 'name_effect': return 'cosmetic';
    case 'decoration': return 'decoration';
    case 'sticker': 
    case 'boost': return 'cosmetic';
    default: return 'cosmetic';
  }
}

function mapShopRarityToInventoryRarity(shopRarity: string): 'common' | 'rare' | 'epic' | 'legendary' {
  switch (shopRarity?.toLowerCase()) {
    case 'common': return 'common';
    case 'rare': return 'rare';
    case 'epic': return 'epic';
    case 'legendary': 
    case 'mythical': return 'legendary';
    default: return 'common';
  }
}

function isUsableItem(type: string): boolean {
  const usableTypes = ['token', 'name_color', 'name_effect', 'boost'];
  return usableTypes.includes(type);
}
