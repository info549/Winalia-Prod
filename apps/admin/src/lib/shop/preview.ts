/**
 * Shared helpers to map a ShopProduct to preview display props.
 * Used by both the ProductPreviewModal and the shop table thumbnails.
 */
import type { ShopProduct, ShopItemType, ShopRarity } from '@/types';

export interface PreviewProps {
  title: string;
  subtitle: string;
  imageUrl?: string;
  colorHex?: string;
  effectLabel?: string;
  rarityBadge?: { label: string; className: string };
  priceLabel: string;
  typeLabel: string;
  bgClassName: string;
}

const TYPE_LABELS: Record<ShopItemType, string> = {
  avatar: 'Avatar',
  team_avatar: 'Team Avatar',
  name_color: 'Name Color',
  name_effect: 'Name Effect',
  decoration: 'Decoration',
  boost: 'Boost',
  sticker: 'Sticker',
  token: 'Token',
  battle_pass: 'Battle Pass',
};

const RARITY_STYLES: Record<ShopRarity, string> = {
  Epic: 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300',
  Legendary: 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300',
  Mythical: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
};

const TYPE_BG: Record<ShopItemType, string> = {
  avatar: 'bg-gradient-to-br from-brand-500/10 to-brand-600/5',
  team_avatar: 'bg-gradient-to-br from-blue-500/10 to-blue-600/5',
  name_color: 'bg-gradient-to-br from-purple-500/10 to-pink-500/5',
  name_effect: 'bg-gradient-to-br from-cyan-500/10 to-purple-500/5',
  decoration: 'bg-gradient-to-br from-amber-500/10 to-orange-500/5',
  boost: 'bg-gradient-to-br from-green-500/10 to-emerald-500/5',
  sticker: 'bg-gradient-to-br from-pink-500/10 to-rose-500/5',
  token: 'bg-gradient-to-br from-yellow-500/10 to-amber-500/5',
  battle_pass: 'bg-gradient-to-br from-indigo-500/10 to-violet-500/5',
};

export function getPreviewProps(product: ShopProduct): PreviewProps {
  const typeLabel = TYPE_LABELS[product.type] ?? product.type;

  return {
    title: product.title,
    subtitle: product.description,
    imageUrl: product.imageUrl ?? product.assets.find(a => a.isPrimary)?.url,
    colorHex: product.colorHex,
    effectLabel: product.effectType,
    rarityBadge: product.rarity
      ? { label: product.rarity, className: RARITY_STYLES[product.rarity] }
      : undefined,
    priceLabel: `${product.priceCoins.toLocaleString()} Coins`,
    typeLabel,
    bgClassName: product.previewConfig?.bgGradient ?? TYPE_BG[product.type] ?? 'bg-surface-alt',
  };
}

export function getTypeLabel(type: ShopItemType): string {
  return TYPE_LABELS[type] ?? type;
}

export function getRarityClassName(rarity: ShopRarity): string {
  return RARITY_STYLES[rarity] ?? '';
}