import type {
  ShopItemBase,
  ActiveRotation,
  ScheduledRotation,
  ShopRotationData,
  RotationItemConfig,
  DayScheduleConfig,
  ScheduleValidation,
} from '@/types/shop';
import {
  SHOP_ITEMS_CATALOG,
  MOCK_ACTIVE_ROTATION,
  MOCK_SCHEDULED_ROTATIONS,
  getShopItemById,
} from './mockShopData';

// TODO: Replace with Supabase queries when backend is ready
// import { createClient } from '@/lib/supabase/server';

/**
 * Get all available shop items for scheduling
 */
export async function getAllShopItems(): Promise<ShopItemBase[]> {
  // TODO: Replace with Supabase query
  // const supabase = createClient();
  // const { data, error } = await supabase.from('shop_items').select('*');
  // if (error) throw error;
  // return data;
  
  return Promise.resolve(SHOP_ITEMS_CATALOG);
}

/**
 * Get current active rotation
 */
export async function getActiveRotation(): Promise<ActiveRotation | null> {
  // TODO: Replace with Supabase query
  // const supabase = createClient();
  // const { data, error } = await supabase
  //   .from('shop_rotations')
  //   .select('*')
  //   .eq('is_active', true)
  //   .single();
  // if (error) return null;
  // return data;
  
  return Promise.resolve(MOCK_ACTIVE_ROTATION);
}

/**
 * Get scheduled rotations
 */
export async function getScheduledRotations(): Promise<ScheduledRotation[]> {
  // TODO: Replace with Supabase query
  // const supabase = createClient();
  // const { data, error } = await supabase
  //   .from('shop_rotations')
  //   .select('*')
  //   .eq('is_active', false)
  //   .order('date', { ascending: true });
  // if (error) throw error;
  // return data;
  
  return Promise.resolve(MOCK_SCHEDULED_ROTATIONS);
}

/**
 * Get full rotation data (active + schedule)
 */
export async function getShopRotationData(): Promise<ShopRotationData> {
  const [activeRotation, schedule] = await Promise.all([
    getActiveRotation(),
    getScheduledRotations(),
  ]);

  return {
    activeRotation,
    schedule,
  };
}

/**
 * Save a scheduled rotation for a specific date
 */
export async function saveScheduledRotation(
  date: string,
  items: RotationItemConfig[]
): Promise<ScheduledRotation> {
  // TODO: Replace with Supabase mutation
  // const supabase = createClient();
  // const dayOfWeek = new Date(date).getDay();
  // const { data, error } = await supabase
  //   .from('shop_rotations')
  //   .upsert({
  //     date,
  //     day_of_week: dayOfWeek,
  //     items,
  //     is_active: false,
  //   })
  //   .select()
  //   .single();
  // if (error) throw error;
  // return data;

  const dayOfWeek = new Date(date).getDay();
  const newRotation: ScheduledRotation = {
    id: `rotation-${Date.now()}`,
    date,
    dayOfWeek,
    items,
    isActive: false,
  };

  // Mock: Update in-memory array
  const existingIndex = MOCK_SCHEDULED_ROTATIONS.findIndex((r) => r.date === date);
  if (existingIndex >= 0) {
    MOCK_SCHEDULED_ROTATIONS[existingIndex] = newRotation;
  } else {
    MOCK_SCHEDULED_ROTATIONS.push(newRotation);
  }

  return Promise.resolve(newRotation);
}

/**
 * Delete a scheduled rotation
 */
export async function deleteScheduledRotation(date: string): Promise<void> {
  // TODO: Replace with Supabase mutation
  // const supabase = createClient();
  // const { error } = await supabase
  //   .from('shop_rotations')
  //   .delete()
  //   .eq('date', date);
  // if (error) throw error;

  const index = MOCK_SCHEDULED_ROTATIONS.findIndex((r) => r.date === date);
  if (index >= 0) {
    MOCK_SCHEDULED_ROTATIONS.splice(index, 1);
  }

  return Promise.resolve();
}

/**
 * Copy a day's configuration to another date
 */
export async function copyDayConfiguration(
  sourceDate: string,
  targetDate: string
): Promise<ScheduledRotation> {
  const schedule = await getScheduledRotations();
  const sourceRotation = schedule.find((r) => r.date === sourceDate);

  if (!sourceRotation) {
    throw new Error(`No rotation found for date: ${sourceDate}`);
  }

  // Reset quantities for the copy
  const copiedItems = sourceRotation.items.map((item) => ({
    ...item,
    remainingQuantity: item.quantity,
  }));

  return saveScheduledRotation(targetDate, copiedItems);
}

/**
 * Bulk apply a configuration to multiple dates (e.g., all weekdays)
 */
export async function bulkApplyConfiguration(
  sourceDate: string,
  targetDates: string[]
): Promise<ScheduledRotation[]> {
  const schedule = await getScheduledRotations();
  const sourceRotation = schedule.find((r) => r.date === sourceDate);

  if (!sourceRotation) {
    throw new Error(`No rotation found for date: ${sourceDate}`);
  }

  const results: ScheduledRotation[] = [];

  for (const targetDate of targetDates) {
    const copiedItems = sourceRotation.items.map((item) => ({
      ...item,
      remainingQuantity: item.quantity,
    }));
    const result = await saveScheduledRotation(targetDate, copiedItems);
    results.push(result);
  }

  return results;
}

/**
 * Validate schedule completeness
 */
export function validateSchedule(schedule: ScheduledRotation[]): ScheduleValidation {
  const errors: { date: string; message: string }[] = [];
  const warnings: { date: string; message: string }[] = [];

  // Check next 7 days have rotations
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() + i);
    const dateString = checkDate.toISOString().split('T')[0];

    const rotation = schedule.find((r) => r.date === dateString);

    if (!rotation) {
      errors.push({
        date: dateString,
        message: 'No rotation scheduled',
      });
    } else if (rotation.items.length === 0) {
      errors.push({
        date: dateString,
        message: 'Rotation has no items',
      });
    } else if (rotation.items.length < 4) {
      warnings.push({
        date: dateString,
        message: `Only ${rotation.items.length} items scheduled (recommended: 4-6)`,
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * AUTOMATION: Promote next scheduled rotation to active
 * This should be called by a cron job at midnight UTC
 */
export async function promoteNextRotation(): Promise<ActiveRotation | null> {
  // TODO: Replace with Supabase edge function
  // This will be called by a Supabase Edge Function on a cron schedule
  // Example: https://supabase.com/docs/guides/functions/schedule-functions
  
  const today = new Date().toISOString().split('T')[0];
  const schedule = await getScheduledRotations();
  
  // Find today's scheduled rotation
  const nextRotation = schedule.find((r) => r.date === today);
  
  if (!nextRotation) {
    console.warn(`No rotation scheduled for ${today}`);
    return null;
  }

  // Calculate expiration (next midnight UTC)
  const expiresAt = new Date();
  expiresAt.setUTCDate(expiresAt.getUTCDate() + 1);
  expiresAt.setUTCHours(0, 0, 0, 0);

  const newActiveRotation: ActiveRotation = {
    id: `rotation-active-${Date.now()}`,
    dayId: `day-${today}`,
    items: nextRotation.items.map((item) => ({
      ...item,
      remainingQuantity: item.quantity, // Reset stock
    })),
    startedAt: new Date().toISOString(),
    expiresAt: expiresAt.toISOString(),
  };

  // TODO: Supabase transaction:
  // 1. Set current active rotation to inactive
  // 2. Create new active rotation
  // 3. Mark scheduled rotation as active
  
  // Mock implementation
  Object.assign(MOCK_ACTIVE_ROTATION, newActiveRotation);
  nextRotation.isActive = true;

  return newActiveRotation;
}

/**
 * Decrease item quantity after purchase (called by shop service)
 */
export async function decreaseItemQuantity(
  itemId: string,
  amount: number = 1
): Promise<void> {
  // TODO: Replace with Supabase mutation
  // const supabase = createClient();
  // const { error } = await supabase.rpc('decrease_rotation_item_quantity', {
  //   item_id: itemId,
  //   amount,
  // });
  // if (error) throw error;

  const activeRotation = await getActiveRotation();
  if (!activeRotation) return;

  const item = activeRotation.items.find((i) => i.itemId === itemId);
  if (item) {
    item.remainingQuantity = Math.max(0, item.remainingQuantity - amount);
  }
}

/**
 * Get item availability in current rotation
 */
export async function getItemAvailability(itemId: string): Promise<{
  available: boolean;
  remainingQuantity: number;
  priceCoins: number;
  priceCash?: number;
} | null> {
  const activeRotation = await getActiveRotation();
  if (!activeRotation) return null;

  const item = activeRotation.items.find((i) => i.itemId === itemId);
  if (!item) return null;

  return {
    available: item.remainingQuantity > 0,
    remainingQuantity: item.remainingQuantity,
    priceCoins: item.priceCoins,
    priceCash: item.priceCash,
  };
}