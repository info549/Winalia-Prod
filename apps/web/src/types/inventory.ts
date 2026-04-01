/**
 * Inventory Types
 * Shared types for user inventory items (tokens, cosmetics, avatars, decorations)
 */

export type InventoryCategory = 'token' | 'cosmetic' | 'avatar' | 'decoration';
export type InventoryRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  category: InventoryCategory;
  quantity: number;
  rarity: InventoryRarity;
  iconImage?: string;
  imageUrl?: string;
  source?: string;
  usable: boolean;
  dateAcquired?: string;
  equipped?: boolean;
  shopItemId?: string;
  shopItemIdString?: string;
  effectType?: string;
  effectColor?: string;
  decorationVariant?: string;
  tag?: string;
}