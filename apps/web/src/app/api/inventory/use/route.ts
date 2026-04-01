import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    console.log('[Inventory Use API] Processing item use...');
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.log('[Inventory Use API] No user found');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { itemId, action = 'use' } = await request.json()

    if (!itemId) {
      return NextResponse.json(
        { error: 'Item ID is required' },
        { status: 400 }
      )
    }

    console.log('[Inventory Use API] User ID:', user.id);
    console.log('[Inventory Use API] Item ID:', itemId);
    console.log('[Inventory Use API] Action:', action);

    // Get the inventory item with shop details
    const { data: inventoryItem, error: itemError } = await supabase
      .from('user_inventory')
      .select(`
        id,
        user_id,
        item_id,
        is_equipped,
        purchased_at,
        shop_items (
          id,
          item_id,
          title,
          type,
          price_coins,
          image_url,
          description,
          rarity,
          effect_type,
          effect_color,
          decoration_variant
        )
      `)
      .eq('id', itemId)
      .eq('user_id', user.id)
      .single()

    if (itemError || !inventoryItem) {
      console.error('[Inventory Use API] Item not found:', itemError);
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      )
    }

    const shopItem = inventoryItem.shop_items;
    console.log('[Inventory Use API] Shop item:', shopItem);

    // Handle different actions based on item type
    let response;
    
    if (action === 'equip') {
      response = await handleEquipItem(supabase, user.id, inventoryItem, shopItem);
    } else if (action === 'unequip') {
      response = await handleUnequipItem(supabase, user.id, inventoryItem, shopItem);
    } else if (action === 'use') {
      response = await handleUseItem(supabase, user.id, inventoryItem, shopItem);
    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      )
    }

    console.log('[Inventory Use API] Response:', response);
    return NextResponse.json(response);
  } catch (error) {
    console.error('[Inventory Use API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function handleEquipItem(supabase: any, userId: string, inventoryItem: any, shopItem: any) {
  const itemType = shopItem.type;
  
  // For items that can be equipped, unequip other items of the same type first
  if (['avatar', 'decoration', 'name_color', 'name_effect'].includes(itemType)) {
    await supabase
      .from('user_inventory')
      .update({ is_equipped: false })
      .eq('user_id', userId)
      .in('item_id', (
        await supabase
          .from('shop_items')
          .select('id')
          .eq('type', itemType)
      ).data?.map((item: any) => item.id) || []);
  }
  
  // Equip the selected item
  const { error } = await supabase
    .from('user_inventory')
    .update({ is_equipped: true })
    .eq('id', inventoryItem.id)
    .eq('user_id', userId);

  if (error) {
    throw new Error(`Failed to equip item: ${error.message}`);
  }

  return {
    success: true,
    message: `${shopItem.title} equipped successfully`,
    action: 'equipped'
  };
}

async function handleUnequipItem(supabase: any, userId: string, inventoryItem: any, shopItem: any) {
  const { error } = await supabase
    .from('user_inventory')
    .update({ is_equipped: false })
    .eq('id', inventoryItem.id)
    .eq('user_id', userId);

  if (error) {
    throw new Error(`Failed to unequip item: ${error.message}`);
  }

  return {
    success: true,
    message: `${shopItem.title} unequipped successfully`,
    action: 'unequipped'
  };
}

async function handleUseItem(supabase: any, userId: string, inventoryItem: any, shopItem: any) {
  const itemType = shopItem.type;
  
  // Handle different item types
  switch (itemType) {
    case 'token':
      // Tokens are consumed and have effects
      return await handleTokenUse(supabase, userId, inventoryItem, shopItem);
    
    case 'name_color':
    case 'name_effect':
      // These are equipped, not consumed
      return await handleEquipItem(supabase, userId, inventoryItem, shopItem);
    
    case 'boost':
      // Boosts apply temporary effects
      return await handleBoostUse(supabase, userId, inventoryItem, shopItem);
    
    default:
      throw new Error('This item cannot be used');
  }
}

async function handleTokenUse(supabase: any, userId: string, inventoryItem: any, shopItem: any) {
  // For now, we'll just remove the item from inventory
  // In a real implementation, you'd apply the token's effect
  
  const { error } = await supabase
    .from('user_inventory')
    .delete()
    .eq('id', inventoryItem.id)
    .eq('user_id', userId);

  if (error) {
    throw new Error(`Failed to use token: ${error.message}`);
  }

  return {
    success: true,
    message: `${shopItem.title} used successfully`,
    action: 'used',
    consumed: true
  };
}

async function handleBoostUse(supabase: any, userId: string, inventoryItem: any, shopItem: any) {
  // Create a boost entry in user_boosts table
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + 1); // 1 hour boost

  const { error } = await supabase
    .from('user_boosts')
    .insert({
      user_id: userId,
      boost_type: shopItem.effect_type || 'general',
      multiplier: 1.5, // Default multiplier
      expires_at: expiresAt.toISOString(),
      is_active: true,
      source: `inventory_${inventoryItem.id}`
    });

  if (error) {
    throw new Error(`Failed to apply boost: ${error.message}`);
  }

  // Remove the boost item from inventory
  await supabase
    .from('user_inventory')
    .delete()
    .eq('id', inventoryItem.id)
    .eq('user_id', userId);

  return {
    success: true,
    message: `${shopItem.title} applied successfully`,
    action: 'used',
    consumed: true,
    boostExpiresAt: expiresAt.toISOString()
  };
}
