'use server';

import { getShopData, purchaseItem, sendGift } from '@/lib/(app)/shop/service';
import type { ShopFilters, ShopResponse, PurchaseResult, GiftResult } from '@/lib/(app)/shop/types';

/**
 * Server action to fetch shop data with filters.
 * TODO: Add authentication check when Supabase is integrated
 */
export async function fetchShopDataAction(filters?: ShopFilters): Promise<ShopResponse> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { groups: [], userBalance: 0, hasMore: false, totalItems: 0, error: 'Not authenticated' };
    // }

    const response = await getShopData(filters);
    return response;
  } catch (error) {
    console.error('Error in fetchShopDataAction:', error);
    return {
      groups: [],
      userBalance: 0,
      hasMore: false,
      totalItems: 0,
      rotationEndsAt: null,
      error: 'Failed to fetch shop data. Please try again.',
    };
  }
}

/**
 * Server action to purchase an item.
 * TODO: Add authentication check and user ID when Supabase is integrated
 */
export async function purchaseItemAction(itemId: string): Promise<PurchaseResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    const result = await purchaseItem(itemId);
    return result;
  } catch (error) {
    console.error('Error in purchaseItemAction:', error);
    return {
      success: false,
      message: 'An error occurred while processing your purchase. Please try again.',
    };
  }
}

/**
 * Server action to send a gift.
 * TODO: Add authentication check and user ID when Supabase is integrated
 */
export async function sendGiftAction(itemId: string, recipient: string): Promise<GiftResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    if (!recipient || recipient.trim() === '') {
      return { success: false, message: 'Please enter a recipient username or email.' };
    }

    const result = await sendGift(itemId, recipient);
    return result;
  } catch (error) {
    console.error('Error in sendGiftAction:', error);
    return {
      success: false,
      message: 'An error occurred while sending the gift. Please try again.',
    };
  }
}