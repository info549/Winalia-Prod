import type { ShopItemBase, ActiveRotation, ScheduledRotation } from '@/types/shop';

// Base shop items catalog (all available items)
export const SHOP_ITEMS_CATALOG: ShopItemBase[] = [
  // Epic Avatars
  {
    id: 'avatar-epic-1',
    title: 'Epic Avatar #1',
    type: 'avatar',
    rarity: 'Epic',
    imageUrl: '/Shop/Avatars/Epic/0883E03B-F522-43D8-8FE0-C0F49BEDE9CE.png',
    defaultPriceCoins: 250,
    defaultQuantity: 100,
  },
  {
    id: 'avatar-epic-2',
    title: 'Epic Avatar #2',
    type: 'avatar',
    rarity: 'Epic',
    imageUrl: '/Shop/Avatars/Epic/1DCC0F10-DFEE-4345-BDBD-B587514529DE.png',
    defaultPriceCoins: 250,
    defaultQuantity: 100,
  },
  {
    id: 'avatar-epic-3',
    title: 'Ninja Avatar',
    type: 'avatar',
    rarity: 'Epic',
    imageUrl: '/Shop/Avatars/Epic/Ninja.png',
    defaultPriceCoins: 300,
    defaultQuantity: 50,
  },
  // Legendary Avatars
  {
    id: 'avatar-legendary-1',
    title: 'Drake Avatar',
    type: 'avatar',
    rarity: 'Legendary',
    imageUrl: '/Shop/Avatars/Legendary/Drake.png',
    defaultPriceCoins: 500,
    defaultPriceCash: 4.99,
    defaultQuantity: 50,
  },
  {
    id: 'avatar-legendary-2',
    title: 'Messi Avatar',
    type: 'avatar',
    rarity: 'Legendary',
    imageUrl: '/Shop/Avatars/Legendary/Messi.png',
    defaultPriceCoins: 500,
    defaultPriceCash: 4.99,
    defaultQuantity: 50,
  },
  {
    id: 'avatar-legendary-3',
    title: 'The Rock Avatar',
    type: 'avatar',
    rarity: 'Legendary',
    imageUrl: '/Shop/Avatars/Legendary/The rock.png',
    defaultPriceCoins: 500,
    defaultPriceCash: 4.99,
    defaultQuantity: 50,
  },
  // Mythical Avatars
  {
    id: 'avatar-mythical-1',
    title: 'Mythical Avatar #1',
    type: 'avatar',
    rarity: 'Mythical',
    imageUrl: '/Shop/Avatars/Mythical/1.png',
    defaultPriceCoins: 1000,
    defaultPriceCash: 9.99,
    defaultQuantity: 25,
  },
  {
    id: 'avatar-mythical-2',
    title: 'Mythical Avatar #2',
    type: 'avatar',
    rarity: 'Mythical',
    imageUrl: '/Shop/Avatars/Mythical/2.png',
    defaultPriceCoins: 1000,
    defaultPriceCash: 9.99,
    defaultQuantity: 25,
  },
  // Name Effects
  {
    id: 'name-effect-1',
    title: 'Gradient Shift',
    type: 'name_effect',
    effectType: 'Gradient Shift',
    effectColor: 'from-purple-500 to-pink-500',
    defaultPriceCoins: 150,
    defaultQuantity: 200,
  },
  {
    id: 'name-effect-2',
    title: 'Neon Pulse',
    type: 'name_effect',
    effectType: 'Neon Pulse',
    effectColor: 'text-cyan-400',
    defaultPriceCoins: 150,
    defaultQuantity: 200,
  },
  {
    id: 'name-effect-3',
    title: 'Holographic',
    type: 'name_effect',
    effectType: 'Holographic',
    effectColor: 'text-indigo-400',
    defaultPriceCoins: 200,
    defaultQuantity: 150,
  },
  // Decorations
  {
    id: 'decoration-1',
    title: 'Aurora Orbit',
    type: 'decoration',
    decorationVariant: 'aurora-orbit',
    imageUrl: '/Shop/Decorations/aurora-orbit.png',
    defaultPriceCoins: 300,
    defaultQuantity: 100,
  },
  {
    id: 'decoration-2',
    title: 'Electric Storm',
    type: 'decoration',
    decorationVariant: 'electric-storm',
    imageUrl: '/Shop/Decorations/electric-storm.png',
    defaultPriceCoins: 300,
    defaultQuantity: 100,
  },
  // Boosts
  {
    id: 'boost-xp-1',
    title: 'XP Boost 2x (24h)',
    type: 'boost',
    description: 'Double XP for 24 hours',
    defaultPriceCoins: 100,
    defaultQuantity: 500,
  },
  {
    id: 'boost-coins-1',
    title: 'Coin Boost 1.5x (24h)',
    type: 'boost',
    description: 'Earn 50% more coins for 24 hours',
    defaultPriceCoins: 150,
    defaultQuantity: 500,
  },
  // Tokens
  {
    id: 'token-500',
    title: '500 W-Coins',
    type: 'token',
    description: '500 W-Coins bundle',
    imageUrl: '/Icons & Currencies/PNG/W-Coins.png',
    defaultPriceCoins: 0,
    defaultPriceCash: 4.99,
    defaultQuantity: 9999,
  },
  {
    id: 'token-1000',
    title: '1000 W-Coins',
    type: 'token',
    description: '1000 W-Coins bundle',
    imageUrl: '/Icons & Currencies/PNG/W-Coins.png',
    defaultPriceCoins: 0,
    defaultPriceCash: 9.99,
    defaultQuantity: 9999,
  },
  // Battle Pass
  {
    id: 'battle-pass-s1',
    title: 'Season 1 Battle Pass',
    type: 'battle_pass',
    description: 'Unlock exclusive rewards',
    defaultPriceCoins: 950,
    defaultPriceCash: 9.99,
    defaultQuantity: 9999,
  },
];

// Helper to get next midnight UTC
const getNextMidnightUTC = (daysFromNow: number = 0): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysFromNow);
  date.setUTCHours(24, 0, 0, 0);
  return date.toISOString();
};

// Helper to get date string for scheduling
const getDateString = (daysFromNow: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

// Active rotation (current day's lineup)
export const MOCK_ACTIVE_ROTATION: ActiveRotation = {
  id: 'rotation-active-1',
  dayId: 'day-' + getDateString(0),
  items: [
    {
      itemId: 'avatar-epic-1',
      priceCoins: 250,
      quantity: 100,
      remainingQuantity: 73,
    },
    {
      itemId: 'avatar-legendary-1',
      priceCoins: 500,
      priceCash: 4.99,
      quantity: 50,
      remainingQuantity: 42,
    },
    {
      itemId: 'name-effect-1',
      priceCoins: 150,
      quantity: 200,
      remainingQuantity: 156,
    },
    {
      itemId: 'decoration-1',
      priceCoins: 300,
      quantity: 100,
      remainingQuantity: 88,
    },
    {
      itemId: 'boost-xp-1',
      priceCoins: 100,
      quantity: 500,
      remainingQuantity: 423,
    },
    {
      itemId: 'token-500',
      priceCoins: 0,
      priceCash: 4.99,
      quantity: 9999,
      remainingQuantity: 9999,
    },
  ],
  startedAt: new Date(new Date().setUTCHours(0, 0, 0, 0)).toISOString(),
  expiresAt: getNextMidnightUTC(0),
};

// Scheduled rotations for upcoming days
export const MOCK_SCHEDULED_ROTATIONS: ScheduledRotation[] = [
  // Tomorrow
  {
    id: 'rotation-scheduled-1',
    date: getDateString(1),
    dayOfWeek: new Date(new Date().setDate(new Date().getDate() + 1)).getDay(),
    items: [
      {
        itemId: 'avatar-epic-2',
        priceCoins: 250,
        quantity: 100,
        remainingQuantity: 100,
      },
      {
        itemId: 'avatar-legendary-2',
        priceCoins: 500,
        priceCash: 4.99,
        quantity: 50,
        remainingQuantity: 50,
      },
      {
        itemId: 'name-effect-2',
        priceCoins: 150,
        quantity: 200,
        remainingQuantity: 200,
      },
      {
        itemId: 'decoration-2',
        priceCoins: 300,
        quantity: 100,
        remainingQuantity: 100,
      },
      {
        itemId: 'boost-coins-1',
        priceCoins: 150,
        quantity: 500,
        remainingQuantity: 500,
      },
      {
        itemId: 'token-1000',
        priceCoins: 0,
        priceCash: 9.99,
        quantity: 9999,
        remainingQuantity: 9999,
      },
    ],
    isActive: false,
  },
  // Day after tomorrow
  {
    id: 'rotation-scheduled-2',
    date: getDateString(2),
    dayOfWeek: new Date(new Date().setDate(new Date().getDate() + 2)).getDay(),
    items: [
      {
        itemId: 'avatar-epic-3',
        priceCoins: 300,
        quantity: 50,
        remainingQuantity: 50,
      },
      {
        itemId: 'avatar-legendary-3',
        priceCoins: 500,
        priceCash: 4.99,
        quantity: 50,
        remainingQuantity: 50,
      },
      {
        itemId: 'avatar-mythical-1',
        priceCoins: 1000,
        priceCash: 9.99,
        quantity: 25,
        remainingQuantity: 25,
      },
      {
        itemId: 'name-effect-3',
        priceCoins: 200,
        quantity: 150,
        remainingQuantity: 150,
      },
      {
        itemId: 'boost-xp-1',
        priceCoins: 100,
        quantity: 500,
        remainingQuantity: 500,
      },
      {
        itemId: 'battle-pass-s1',
        priceCoins: 950,
        priceCash: 9.99,
        quantity: 9999,
        remainingQuantity: 9999,
      },
    ],
    isActive: false,
  },
  // +3 days
  {
    id: 'rotation-scheduled-3',
    date: getDateString(3),
    dayOfWeek: new Date(new Date().setDate(new Date().getDate() + 3)).getDay(),
    items: [
      {
        itemId: 'avatar-epic-1',
        priceCoins: 250,
        quantity: 100,
        remainingQuantity: 100,
      },
      {
        itemId: 'avatar-mythical-2',
        priceCoins: 1000,
        priceCash: 9.99,
        quantity: 25,
        remainingQuantity: 25,
      },
      {
        itemId: 'name-effect-1',
        priceCoins: 150,
        quantity: 200,
        remainingQuantity: 200,
      },
      {
        itemId: 'decoration-1',
        priceCoins: 300,
        quantity: 100,
        remainingQuantity: 100,
      },
      {
        itemId: 'boost-coins-1',
        priceCoins: 150,
        quantity: 500,
        remainingQuantity: 500,
      },
      {
        itemId: 'token-500',
        priceCoins: 0,
        priceCash: 4.99,
        quantity: 9999,
        remainingQuantity: 9999,
      },
    ],
    isActive: false,
  },
];

// Helper functions for admin
export const getShopItemById = (itemId: string): ShopItemBase | undefined => {
  return SHOP_ITEMS_CATALOG.find((item) => item.id === itemId);
};

export const getShopItemsByType = (type: string): ShopItemBase[] => {
  return SHOP_ITEMS_CATALOG.filter((item) => item.type === type);
};

export const getShopItemsByRarity = (rarity: string): ShopItemBase[] => {
  return SHOP_ITEMS_CATALOG.filter((item) => item.rarity === rarity);
};