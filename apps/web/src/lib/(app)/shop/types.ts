export type ShopItemType =
  | 'avatar'
  | 'team_avatar'
  | 'name_color'
  | 'name_effect'
  | 'decoration'
  | 'boost'
  | 'sticker'
  | 'token'
  | 'battle_pass';

export type AvatarRarity = 'Epic' | 'Legendary' | 'Mythical';

export type NameEffectType = 'Gradient Shift' | 'Neon Pulse' | 'Holographic' | 'Cosmic Drift' | 'Flame Wave';

export type DecorationVariant = 'aurora-orbit' | 'electric-storm' | 'ember-core' | 'ocean-tide';

export type ShopCategory = 'All items' | 'Cosmetics' | 'Tokens' | 'Stickers' | 'Gameplay Boosts';

export type ShopItem = {
  id: string;
  title: string;
  type: ShopItemType;
  priceCoins: number;
  priceCash?: number;
  description?: string;
  tag?: string;
  imageUrl?: string;
  rarity?: AvatarRarity;
  colorHex?: string;
  effectType?: NameEffectType;
  effectColor?: string;
  decorationVariant?: DecorationVariant;
  quantity?: number;
  remainingQuantity?: number;
  isVisible?: boolean;
  rotationDayId?: string;
  isActive?: boolean;
  rotationStart?: string;
  rotationEnd?: string;
  isOwned?: boolean; // Whether the user owns this item
};

export type ShopGroup = {
  title: string;
  items: ShopItem[];
};

export type ShopFilters = {
  category?: ShopCategory;
  avatarRarity?: AvatarRarity | 'All';
  limit?: number;
  offset?: number;
};

export type ShopResponse = {
  groups: ShopGroup[];
  userBalance: number;
  hasMore: boolean;
  totalItems: number;
  rotationEndsAt: string | null;
  error?: string;
};

export type PurchaseResult = {
  success: boolean;
  message?: string;
  newBalance?: number;
};

export type GiftResult = {
  success: boolean;
  message?: string;
};

// Shop Rotation Types
export type RotationItemConfig = {
  itemId: string;
  priceCoins: number;
  priceCash?: number;
  quantity: number;
  remainingQuantity: number;
};

export type ActiveRotation = {
  id: string;
  dayId: string;
  items: RotationItemConfig[];
  startedAt: string;
  expiresAt: string;
};

export type ScheduledRotation = {
  id: string;
  date: string;
  dayOfWeek: number;
  items: RotationItemConfig[];
  isActive: boolean;
};

export type ShopRotationData = {
  activeRotation: ActiveRotation | null;
  schedule: ScheduledRotation[];
  rotationEndsAt: string | null;
};