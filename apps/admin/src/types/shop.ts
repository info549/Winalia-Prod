// Shop Management Types for Admin Panel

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

export type ShopItemBase = {
  id: string;
  title: string;
  type: ShopItemType;
  description?: string;
  imageUrl?: string;
  rarity?: AvatarRarity;
  colorHex?: string;
  effectType?: NameEffectType;
  effectColor?: string;
  decorationVariant?: DecorationVariant;
  defaultPriceCoins: number;
  defaultPriceCash?: number;
  defaultQuantity: number;
};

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
};

export type DayScheduleConfig = {
  date: string;
  dayOfWeek: number;
  items: {
    itemId: string;
    priceCoins: number;
    priceCash?: number;
    quantity: number;
  }[];
};

export type ShopSchedulerState = {
  allItems: ShopItemBase[];
  schedule: ScheduledRotation[];
  activeRotation: ActiveRotation | null;
  selectedDate: string | null;
  selectedItems: string[];
  isDirty: boolean;
};

export type ScheduleValidation = {
  isValid: boolean;
  errors: {
    date: string;
    message: string;
  }[];
  warnings: {
    date: string;
    message: string;
  }[];
};