/**
 * Inventory Service
 * API functions for inventory operations
 * Now uses real Supabase implementation
 */

import type { InventoryData, UseItemRequest, UseItemResponse } from './types';
import type { InventoryItem } from '@/types/inventory';

/**
 * Fetch inventory for a user
 * Uses the real API endpoint
 */
export async function getInventory(userId: string, cookieStore?: any): Promise<InventoryData> {
  try {
    console.log('[Inventory Service] Getting inventory for user:', userId);
    
    const response = await fetch('/api/inventory', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Inventory Service] API Error:', errorText);
      throw new Error(`Failed to fetch inventory: ${response.status}`);
    }

    const data = await response.json();
    console.log('[Inventory Service] Received data:', data);
    
    return {
      items: data.items || [],
      totalItems: data.totalItems || 0
    };
  } catch (error) {
    console.error('[Inventory Service] Error:', error);
    throw new Error(
      `Failed to fetch inventory: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Use an inventory item
 * Uses the real API endpoint
 */
export async function useInventoryItem(request: UseItemRequest & { action?: 'use' | 'equip' | 'unequip' }): Promise<UseItemResponse> {
  try {
    console.log('[Inventory Service] Using item:', request);
    
    const response = await fetch('/api/inventory/use', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        itemId: request.itemId,
        action: request.action || 'use'
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Inventory Service] Use API Error:', errorText);
      throw new Error(`Failed to use item: ${response.status}`);
    }

    const data = await response.json();
    console.log('[Inventory Service] Use response:', data);
    
    return {
      success: data.success,
      message: data.message,
    };
  } catch (error) {
    console.error('[Inventory Service] Use Error:', error);
    throw new Error(
      `Failed to use item: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}