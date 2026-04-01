import { createServerClient } from '@/lib/supabase/server-helper';
import type {
  ShopItem,
  ShopRotationData,
  ActiveRotation,
  RotationItemConfig,
} from './types';

/**
 * Get current shop rotation data
 */
export async function getShopRotationData(): Promise<ShopRotationData> {
  const supabase = await createServerClient();
  
  // Get current rotation
  const { data: rotation, error: rotationError } = await supabase
    .from('shop_rotations')
    .select('*')
    .eq('is_active', true)
    .gt('ends_at', new Date().toISOString())
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  
  if (rotationError && rotationError.code !== 'PGRST116') {
    throw rotationError;
  }
  
  // If no active rotation, create one
  let activeRotation = rotation;
  if (!activeRotation) {
    activeRotation = await createNextRotation();
  }
  
  // Get rotation items
  const { data: rotationItems, error: itemsError } = await supabase
    .from('rotation_items')
    .select(`
      is_featured,
      shop_items!inner (
        id,
        item_id,
        title,
        type,
        price_coins,
        image_url,
        quantity,
        remaining_quantity
      )
    `)
    .eq('rotation_id', activeRotation.id);
  
  if (itemsError) throw itemsError;
  
  // Transform data to match expected format
  const items: RotationItemConfig[] = rotationItems?.map((ri: any) => ({
    itemId: ri.shop_items.item_id,
    priceCoins: ri.shop_items.price_coins,
    quantity: ri.shop_items.quantity || 9999,
    remainingQuantity: ri.shop_items.remaining_quantity || 9999,
  })) || [];
  
  return {
    activeRotation: {
      id: activeRotation.id,
      dayId: activeRotation.day_id,
      items,
      startedAt: activeRotation.starts_at,
      expiresAt: activeRotation.ends_at,
    },
    schedule: [], // TODO: Implement scheduled rotations
    rotationEndsAt: activeRotation.ends_at,
  };
}

/**
 * Create next day's rotation
 */
export async function createNextRotation() {
  const supabase = await createServerClient();
  
  // Deactivate current rotation
  await supabase
    .from('shop_rotations')
    .update({ is_active: false })
    .eq('is_active', true);
  
  // Create new rotation for tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const nextDay = new Date(tomorrow);
  nextDay.setDate(nextDay.getDate() + 1);
  nextDay.setHours(0, 0, 0, 0);
  
  const { data: rotation, error: rotationError } = await supabase
    .from('shop_rotations')
    .insert({
      day_id: tomorrow.toISOString().split('T')[0],
      starts_at: tomorrow.toISOString(),
      ends_at: nextDay.toISOString(),
      is_active: true,
    })
    .select()
    .single();
  
  if (rotationError) throw rotationError;
  
  // Select random items for rotation (20 items)
  const { data: randomItems, error: itemsError } = await supabase
    .from('shop_items')
    .select('id')
    .eq('is_active', true)
    .eq('is_visible', true)
    .order('RANDOM()')
    .limit(20);
  
  if (itemsError) throw itemsError;
  
  // Add items to rotation
  if (randomItems && randomItems.length > 0) {
    const rotationItems = randomItems.map((item, index) => ({
      rotation_id: rotation.id,
      item_id: item.id,
      is_featured: index < 3, // First 3 items are featured
    }));
    
    await supabase
      .from('rotation_items')
      .insert(rotationItems);
  }
  
  return rotation;
}

/**
 * Get rotation item config for a specific item
 */
export async function getRotationItemConfig(itemId: string): Promise<RotationItemConfig | null> {
  const supabase = await createServerClient();
  
  const { data, error } = await supabase
    .from('rotation_items')
    .select(`
      is_featured,
      shop_items!inner (
        item_id,
        price_coins,
        quantity,
        remaining_quantity
      )
    `)
    .eq('shop_items.item_id', itemId)
    .eq('shop_rotations.is_active', true)
    .single();
  
  if (error || !data) return null;
  
  const shopItem = data as any; // Type assertion for nested object
  
  return {
    itemId: shopItem.shop_items.item_id,
    priceCoins: shopItem.shop_items.price_coins,
    quantity: shopItem.shop_items.quantity || 9999,
    remainingQuantity: shopItem.shop_items.remaining_quantity || 9999,
  };
}

/**
 * Check if an item is available in current rotation
 */
export async function isItemAvailable(itemId: string): Promise<boolean> {
  const config = await getRotationItemConfig(itemId);
  return config ? config.remainingQuantity > 0 : false;
}

/**
 * Get remaining quantity for an item
 */
export async function getRemainingQuantity(itemId: string): Promise<number> {
  const config = await getRotationItemConfig(itemId);
  return config?.remainingQuantity || 0;
}

/**
 * Decrease item quantity after purchase
 */
export async function decreaseItemQuantity(itemId: string, amount: number = 1): Promise<void> {
  const supabase = await createServerClient();
  
  // Find the rotation item
  const { data: rotationItem, error: findError } = await supabase
    .from('rotation_items')
    .select('id')
    .eq('shop_items.item_id', itemId)
    .eq('shop_rotations.is_active', true)
    .single();
  
  if (findError || !rotationItem) return;
  
  // Update the shop item quantity
  await supabase
    .from('shop_items')
    .update({
      remaining_quantity: supabase.rpc('decrement_remaining_quantity', {
        p_item_id: itemId,
        p_amount: amount,
      }),
    })
    .eq('item_id', itemId);
}

/**
 * Get time until rotation expires
 */
export async function getTimeUntilRotationExpires(): Promise<number> {
  const rotationData = await getShopRotationData();
  if (!rotationData.activeRotation) return 0;
  
  const expiresAt = new Date(rotationData.activeRotation.expiresAt);
  const now = new Date();
  return Math.max(0, expiresAt.getTime() - now.getTime());
}

/**
 * Check if rotation has expired and needs refresh
 */
export async function hasRotationExpired(): Promise<boolean> {
  const timeRemaining = await getTimeUntilRotationExpires();
  return timeRemaining <= 0;
}

/**
 * Format time remaining as string
 */
export function formatTimeRemaining(milliseconds: number): string {
  const hours = Math.floor(milliseconds / (1000 * 60 * 60));
  const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  } else {
    return `${seconds}s`;
  }
}