/**
 * Inventory Types
 * Re-export from central types for consistency
 */

import type { InventoryItem } from '@/types/inventory';

export type { InventoryItem, InventoryCategory, InventoryRarity } from '@/types/inventory';

export interface InventoryData {
  items: InventoryItem[];
  totalItems: number;
}

export interface UseItemRequest {
  userId: string;
  itemId: string;
  action?: 'use' | 'equip' | 'unequip';
}

export interface UseItemResponse {
  success: boolean;
  message: string;
  action?: string;
  consumed?: boolean;
  boostExpiresAt?: string;
}