import type {
  ShopItem,
  ShopGroup,
  ShopFilters,
  ShopResponse,
  PurchaseResult,
  GiftResult,
  AvatarRarity,
  NameEffectType,
  DecorationVariant,
} from './types';
import { getShopRotationData } from './rotationService';
import { createClient } from '@/lib/supabase/server';
import { createServerClient } from '@/lib/supabase/server-helper';

const EPIC_AVATAR_FILES = [
  '0883E03B-F522-43D8-8FE0-C0F49BEDE9CE.png',
  '1DCC0F10-DFEE-4345-BDBD-B587514529DE.png',
  '45A7C597-7A2F-4D19-916A-C555493F5296.png',
  '55B0E0EA-F6DA-4D5C-8B40-E00C6DB66F27.png',
  '591415B6-37EC-4C48-B046-BCBD03D0B7E5.png',
  '5B588FC5-A93A-4D64-93E2-1CE73C98DB41.png',
  '5E6A6BB4-A9B7-41FA-9523-9FEC479DF31E.png',
  '786FBF32-6B24-4C96-9053-1D322EE43F27.png',
  '868203C8-F1A6-47D2-8485-259739E70B8A.png',
  '8C5CDD48-C3FF-4667-BD6B-78A9D66FEA43.png',
  '90B79EFD-96D8-4CE9-81C3-1F2DA0845190.png',
  '99C043F7-9584-426A-8BC9-FF2B85022B51.png',
  'A9684816-7E0F-40FA-889A-EB142F4B5D51.png',
  'AA8EA5AB-CADA-4F07-A511-63FB0590986D.png',
  'BCD1F173-AD6A-481E-8B4B-EBA6773D45F8.png',
  'C232D8DF-ABF6-42F6-9D2A-77CD866337DF.png',
  'CBAA3FE6-56B7-4342-AA82-3FD10BFE5393.png',
  'ChatGPT Image 11 avr. 2025, 10_08_42.png',
  'ChatGPT Image 11 avr. 2025, 10_08_50.png',
  'ChatGPT Image 11 avr. 2025, 10_09_05.png',
  'ChatGPT Image 11 avr. 2025, 10_09_10.png',
  'ChatGPT Image 11 avr. 2025, 10_09_13.png',
  'ChatGPT Image 11 avr. 2025, 10_09_22.png',
  'ChatGPT Image 11 avr. 2025, 10_09_26.png',
  'ChatGPT Image 11 avr. 2025, 10_09_30.png',
  'ChatGPT Image 11 avr. 2025, 10_09_33.png',
  'ChatGPT Image 11 avr. 2025, 10_09_40.png',
  'ChatGPT Image 11 avr. 2025, 10_09_43.png',
  'ChatGPT Image 11 avr. 2025, 10_09_47.png',
  'DB25532C-8C75-4E34-8D29-87E8DCC51C8A.png',
  'EABB1595-DCFB-4A1A-8C2E-0EA3A91E5C95.png',
  'EECA601F-DF1C-494C-B4A0-C437F3FEE908.png',
  'FF726789-F623-487A-B11F-69519D15E3C0.png',
  'Ninja.png',
] as const;

const LEGENDARY_AVATAR_FILES = [
  '6ix9ine.png',
  'Andrew Garfield.png',
  'Biggy.png',
  'Billie Eillish.png',
  'Brady.png',
  'Dembélé.png',
  'Dicaprio.png',
  'Drake.png',
  'Einstein.png',
  'Eminem.png',
  'Football Américain.png',
  'Hammilton.png',
  'Holland.png',
  'Jake Paul.png',
  'Johnsson.png',
  'Justin Bieber.png',
  'Kendrick Lamar.png',
  'LebronJames.png',
  'Makhachev.png',
  'Mbappé.png',
  'McGregor.png',
  'Mercredi.png',
  'Messi.png',
  'Micakel Jordan.png',
  'Mickael Jackson.png',
  'Mike Tayson.png',
  'Murphy.png',
  'Neymar.png',
  'Ryan Garcia.png',
  'Shakira.png',
  'Stark.png',
  'Statham.png',
  'The Weekend.png',
  'The rock.png',
  'Timothée Chalamet.png',
  'Travis Scott.png',
  'Vinicius Jr.png',
] as const;

const MYTHICAL_AVATAR_FILES = ['1.png', '2.png'] as const;

const TEAM_AVATAR_FILES = [
  'ChatGPT Image 4 janv. 2026, 00_56_13.png',
  'ChatGPT Image 4 janv. 2026, 00_56_25.png',
  'ChatGPT Image 4 janv. 2026, 00_56_29.png',
  'ChatGPT Image 4 janv. 2026, 00_56_32.png',
  'ChatGPT Image 4 janv. 2026, 00_58_30.png',
] as const;

const RARITY_PRICE_MAP: Record<AvatarRarity, number> = {
  Legendary: 850,
  Epic: 620,
  Mythical: 1250,
};

function formatAvatarName(filename: string, rarity: AvatarRarity): string {
  const nameWithoutExt = filename.replace(/\.png$/i, '');
  if (nameWithoutExt.startsWith('ChatGPT Image')) {
    return `${rarity} Avatar`;
  }
  if (/^[A-F0-9-]+$/i.test(nameWithoutExt)) {
    return `${rarity} Avatar`;
  }
  return nameWithoutExt;
}

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createAvatarItems(rarity: AvatarRarity, files: readonly string[]): ShopItem[] {
  return Array.from(files, (file) => {
    const title = formatAvatarName(file, rarity);
    const slug = slugifyName(title) || slugifyName(file);
    const encodedPath = encodeURI(`/Avatars/${rarity}/${file}`);
    return {
      id: `avatar-${rarity.toLowerCase()}-${slug}`,
      title,
      type: 'avatar',
      priceCoins: RARITY_PRICE_MAP[rarity],
      imageUrl: encodedPath,
      rarity,
      isActive: true,
    };
  });
}

function createTeamAvatarItems(files: readonly string[]): ShopItem[] {
  return Array.from(files, (file, index) => {
    const encodedPath = encodeURI(`/Avatars/Teams/${file}`);
    return {
      id: `team-avatar-${index + 1}`,
      title: `Team Avatar ${index + 1}`,
      type: 'team_avatar',
      priceCoins: 750,
      imageUrl: encodedPath,
      isActive: true,
    };
  });
}

function createNameColorItems(colors: readonly string[]): ShopItem[] {
  return colors.map((color, index) => ({
    id: `name-color-${index + 1}`,
    title: color,
    type: 'name_color',
    priceCoins: 450,
    colorHex: color,
    isActive: true,
  }));
}

function createNameEffectItems(
  presets: { effect: NameEffectType; color: string; price: number }[],
): ShopItem[] {
  return presets.map((preset) => ({
    id: `name-effect-${slugifyName(preset.effect)}`,
    title: preset.effect,
    type: 'name_effect',
    priceCoins: preset.price,
    effectType: preset.effect,
    effectColor: preset.color,
    isActive: true,
  }));
}

// Mock catalog data
const NAME_EFFECT_PRESETS = [
  { effect: 'Gradient Shift' as NameEffectType, color: '#a855f7', price: 560 },
  { effect: 'Neon Pulse' as NameEffectType, color: '#ec4899', price: 540 },
  { effect: 'Holographic' as NameEffectType, color: '#22d3ee', price: 520 },
  { effect: 'Cosmic Drift' as NameEffectType, color: '#f59e0b', price: 510 },
  { effect: 'Flame Wave' as NameEffectType, color: '#ef4444', price: 500 },
];

const NAME_COLOR_PALETTE = [
  '#a855f7',
  '#ec4899',
  '#22d3ee',
  '#f59e0b',
  '#4ade80',
  '#3b82f6',
  '#ef4444',
  '#ff7eb6',
  '#8b5cf6',
  '#10b981',
  '#f97316',
  '#38bdf8',
] as const;

const MOCK_AVATAR_ITEMS: ShopItem[] = [
  ...createAvatarItems('Legendary', LEGENDARY_AVATAR_FILES),
  ...createAvatarItems('Epic', EPIC_AVATAR_FILES),
  ...createAvatarItems('Mythical', MYTHICAL_AVATAR_FILES),
];

const MOCK_TEAM_AVATAR_ITEMS: ShopItem[] = createTeamAvatarItems(TEAM_AVATAR_FILES);
const MOCK_NAME_COLOR_ITEMS: ShopItem[] = createNameColorItems(NAME_COLOR_PALETTE);
const MOCK_NAME_EFFECT_ITEMS: ShopItem[] = createNameEffectItems(NAME_EFFECT_PRESETS);

const MOCK_DECORATION_ITEMS: ShopItem[] = [
  {
    id: 'deco-aurora',
    title: 'Aurora Orbit',
    type: 'decoration',
    priceCoins: 640,
    decorationVariant: 'aurora-orbit',
    isActive: true,
  },
  {
    id: 'deco-electric',
    title: 'Electric Storm',
    type: 'decoration',
    priceCoins: 610,
    decorationVariant: 'electric-storm',
    isActive: true,
  },
  {
    id: 'deco-ember',
    title: 'Ember Core',
    type: 'decoration',
    priceCoins: 600,
    decorationVariant: 'ember-core',
    isActive: true,
  },
  {
    id: 'deco-ocean',
    title: 'Ocean Tide',
    type: 'decoration',
    priceCoins: 630,
    decorationVariant: 'ocean-tide',
    isActive: true,
  },
];

// Sticker filenames from /public/stickers
const STICKER_FILES = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];

// Sticker metadata (title, description, price, quantity)
const STICKER_METADATA: Record<string, { title: string; description?: string; price: number; quantity: number }> = {
  '1.png': { title: 'Victory Burst', description: 'Celebrate your wins', price: 320, quantity: 50 },
  '2.png': { title: 'GG Pulse', description: 'Classic good game', price: 300, quantity: 0 },
  '3.png': { title: 'Clutch Mode', description: 'For those epic moments', price: 350, quantity: 75 },
  '4.png': { title: 'Hyper Wow', description: 'Express amazement', price: 300, quantity: 100 },
  '5.png': { title: 'Fire Streak', description: 'On a hot streak', price: 380, quantity: 60 },
  '6.png': { title: 'Champion Crown', description: 'Show your dominance', price: 400, quantity: 40 },
};

/**
 * Helper to generate sticker items from filenames
 */
function createStickerItems(): ShopItem[] {
  return STICKER_FILES.map((filename) => {
    const metadata = STICKER_METADATA[filename] || {
      title: filename.replace('.png', ''),
      price: 300,
      quantity: 50,
    };

    return {
      id: `sticker-${filename.replace('.png', '')}`,
      title: metadata.title,
      type: 'sticker',
      priceCoins: metadata.price,
      description: metadata.description,
      imageUrl: `/stickers/${filename}`,
      quantity: metadata.quantity,
      remainingQuantity: metadata.quantity,
      isVisible: true,
      isActive: metadata.quantity > 0,
    };
  });
}

const MOCK_STICKER_ITEMS: ShopItem[] = createStickerItems();

const MOCK_TOKEN_ITEMS: ShopItem[] = [
  {
    id: 'token-snipe',
    title: 'Snipe',
    type: 'token',
    priceCoins: 150,
    description: 'Reveal your opponent before joining a WinaMatch.',
    imageUrl: '/images/snipe-icon.png',
    isActive: true,
  },
  {
    id: 'token-anti-snipe',
    title: 'Anti-Snipe',
    type: 'token',
    priceCoins: 200,
    description: 'Protect yourself from being sniped in a WinaMatch.',
    imageUrl: '/images/anti-snipe-icon.png',
    isActive: true,
  },
  {
    id: 'token-username-change',
    title: 'Change Username',
    type: 'token',
    priceCoins: 500,
    description: 'Change your display name once.',
    imageUrl: '/images/change-username-icon.png',
    isActive: true,
  },
  {
    id: 'token-unlink-account',
    title: 'Unlink Game Account',
    type: 'token',
    priceCoins: 350,
    description: 'Unlink your connected game account to link a different one.',
    imageUrl: '/images/unlink-game-account-icon.png',
    isActive: true,
  },
  {
    id: 'token-protect-streak',
    title: 'Protect Streak',
    type: 'token',
    priceCoins: 300,
    description: 'Protect your win streak from resetting after a loss.',
    imageUrl: '/images/protect-streak-icon.png',
    isActive: true,
  },
  {
    id: 'token-reset-stats',
    title: 'Reset Stats',
    type: 'token',
    priceCoins: 400,
    description: 'Reset all your match statistics to start fresh.',
    imageUrl: '/images/reset-stats-icon.png',
    isActive: true,
  },
];

const MOCK_BOOST_ITEMS: ShopItem[] = [
  {
    id: 'boost-xp',
    title: 'XP Boost',
    type: 'boost',
    priceCoins: 400,
    tag: '2x for 24h',
    description: 'Double XP for 24 hours',
    isActive: true,
  },
  {
    id: 'boost-coins',
    title: 'Coin Boost',
    type: 'boost',
    priceCoins: 450,
    tag: '1.5x for 48h',
    description: '1.5x coins for 48 hours',
    isActive: true,
  },
  {
    id: 'boost-premium',
    title: 'Premium Pass',
    type: 'boost',
    priceCoins: 1200,
    tag: '30 days',
    description: 'All boosts + exclusive items',
    isActive: true,
  },
];

/**
 * Fetches shop data with optional filters.
 * Now uses Supabase to fetch real data
 */
export async function getShopData(filters?: ShopFilters): Promise<ShopResponse> {
  try {
    const supabase = await createServerClient();
    
    // Get user session
    const { data: { user } } = await supabase.auth.getUser();
    
    // Fetch shop items
    let query = supabase
      .from('shop_items')
      .select('*')
      .eq('is_active', true)
      .eq('is_visible', true);
    
    const { data: items, error: itemsError } = await query.order('created_at', { ascending: false });
    
    if (itemsError) {
      console.error('Error fetching shop items:', itemsError);
      return {
        groups: [],
        userBalance: 0,
        hasMore: false,
        totalItems: 0,
        rotationEndsAt: null,
        error: 'Failed to load shop items',
      };
    }
    
    // Get user balance if authenticated
    let userBalance = 0;
    if (user) {
      const { data: wallet } = await supabase
        .from('wallets')
        .select('wcoins_balance')
        .eq('user_id', user.id)
        .single();
      
      userBalance = wallet?.wcoins_balance || 0;
    }
    
    // Get user inventory to mark owned items
    let ownedItemIds: string[] = [];
    if (user) {
      const { data: inventory } = await supabase
        .from('user_inventory')
        .select('item_id')
        .eq('user_id', user.id);
      
      ownedItemIds = inventory?.map((item: any) => item.item_id) || [];
    }
    
    // Mark owned items
    const itemsWithOwnership = items?.map((item: any) => ({
      id: item.id,
      title: item.title,
      type: item.type,
      priceCoins: item.price_coins,
      description: item.description,
      tag: item.tag,
      imageUrl: item.image_url,
      rarity: item.rarity,
      colorHex: item.color_hex,
      effectType: item.effect_type,
      effectColor: item.effect_color,
      decorationVariant: item.decoration_variant,
      quantity: item.quantity,
      remainingQuantity: item.remaining_quantity,
      isVisible: item.is_visible,
      isActive: item.is_active,
      rotationStart: undefined, // Not in schema yet
      rotationEnd: undefined,   // Not in schema yet
      isOwned: ownedItemIds.includes(item.item_id), // Use item_id not id
    })) || [];
    
    // Apply filters
    let filteredItems = itemsWithOwnership;
    
    if (filters?.avatarRarity && filters.avatarRarity !== 'All') {
      filteredItems = filteredItems.filter(
        (item: any) => item.type !== 'avatar' || item.rarity === filters.avatarRarity,
      );
    }
    
    // Group items by type
    const avatarItems = filteredItems.filter((item: any) => item.type === 'avatar');
    const teamAvatarItems = filteredItems.filter((item: any) => item.type === 'team_avatar');
    const nameColorItems = filteredItems.filter((item: any) => item.type === 'name_color');
    const nameEffectItems = filteredItems.filter((item: any) => item.type === 'name_effect');
    const decorationItems = filteredItems.filter((item: any) => item.type === 'decoration');
    const tokenItems = filteredItems.filter((item: any) => item.type === 'token');
    const stickerItems = filteredItems.filter((item: any) => item.type === 'sticker');
    const boostItems = filteredItems.filter((item: any) => item.type === 'boost');
    
    const cosmeticGroups: ShopGroup[] = [
      { title: 'Avatars', items: avatarItems },
      { title: 'Team Avatars', items: teamAvatarItems },
      { title: 'Name Colors', items: nameColorItems },
      { title: 'Name Effects', items: nameEffectItems },
      { title: 'Decorations', items: decorationItems },
    ];
    
    const tokenGroups: ShopGroup[] = [{ title: 'Tokens', items: tokenItems }];
    const stickerGroups: ShopGroup[] = [{ title: 'Stickers', items: stickerItems }];
    const boostGroups: ShopGroup[] = [{ title: 'Gameplay Boosts', items: boostItems }];
    
    let groups: ShopGroup[] = [];
    
    // Apply category filter
    if (!filters?.category || filters.category === 'All items') {
      groups = [...cosmeticGroups, ...tokenGroups, ...stickerGroups, ...boostGroups];
    } else if (filters.category === 'Cosmetics') {
      groups = cosmeticGroups;
    } else if (filters.category === 'Tokens') {
      groups = tokenGroups;
    } else if (filters.category === 'Stickers') {
      groups = stickerGroups;
    } else if (filters.category === 'Gameplay Boosts') {
      groups = boostGroups;
    }
    
    // Fetch rotation data for countdown
    const rotationData = await getShopRotationData();
    
    return {
      groups,
      userBalance,
      hasMore: false,
      totalItems: filteredItems.length,
      rotationEndsAt: rotationData.rotationEndsAt,
    };
  } catch (error) {
    console.error('Error fetching shop data:', error);
    return {
      groups: [],
      userBalance: 0,
      hasMore: false,
      totalItems: 0,
      rotationEndsAt: null,
      error: 'Failed to load shop data. Please try again.',
    };
  }
}

/**
 * Purchases an item for the current user.
 * Now uses Supabase transaction
 */
export async function purchaseItem(itemId: string): Promise<PurchaseResult> {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }

    // Get item details
    const { data: item, error: itemError } = await supabase
      .from('shop_items')
      .select('id, price_coins, is_active, item_id')
      .eq('id', itemId)
      .single();
    
    if (itemError || !item) {
      return { success: false, message: 'Item not found.' };
    }
    
    if (!item.is_active) {
      return { success: false, message: 'Item is not available.' };
    }

    // Use stored procedure for purchase
    const { data, error } = await supabase.rpc('purchase_shop_item', {
      p_user_id: user.id,
      p_item_id: item.id,
      p_price: item.price_coins,
    });

    if (error) {
      console.error('Purchase error:', error);
      return { success: false, message: error.message };
    }

    const result = data?.[0];
    if (!result.success) {
      return { success: false, message: result.message };
    }

    // If it's a snipe token, add to wallet
    if (item.item_id === 'token-snipe') {
      const { addSnipeTokens } = await import('../wallet/snipes');
      await addSnipeTokens(user.id, 1, `shop-${Date.now()}`);
    }

    return {
      success: true,
      message: 'Purchase successful!',
      newBalance: result.new_balance,
    };
  } catch (error) {
    console.error('Error purchasing item:', error);
    return {
      success: false,
      message: 'An error occurred while processing your purchase. Please try again.',
    };
  }
}

/**
 * Sends an item as a gift to another user.
 * Now uses Supabase transaction
 */
export async function sendGift(itemId: string, recipient: string): Promise<GiftResult> {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }

    // Get item details
    const { data: item, error: itemError } = await supabase
      .from('shop_items')
      .select('id, price_coins, is_active')
      .eq('id', itemId)
      .single();
    
    if (itemError || !item) {
      return { success: false, message: 'Item not found.' };
    }
    
    if (!item.is_active) {
      return { success: false, message: 'Item is not available.' };
    }

    // Find recipient by username
    const { data: recipientUser, error: recipientError } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', recipient)
      .single();
    
    if (recipientError || !recipientUser) {
      return { success: false, message: 'User not found.' };
    }

    // Use stored procedure for gift
    const { data, error } = await supabase.rpc('send_shop_gift', {
      p_sender_id: user.id,
      p_recipient_id: recipientUser.id,
      p_item_id: item.id,
      p_price: item.price_coins,
    });

    if (error) {
      console.error('Gift error:', error);
      return { success: false, message: error.message };
    }

    const result = data?.[0];
    if (!result.success) {
      return { success: false, message: result.message };
    }

    return {
      success: true,
      message: `Gift sent successfully to ${recipient}!`,
    };
  } catch (error) {
    console.error('Error sending gift:', error);
    return {
      success: false,
      message: 'An error occurred while sending the gift. Please try again.',
    };
  }
}