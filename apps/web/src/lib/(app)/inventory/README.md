# Inventory Backend Implementation

## Overview
Complete backend logic layer for the profile/inventory system with real Supabase integration.

## Architecture

### Database Tables
- **`user_inventory`** - User's owned items
- **`shop_items`** - Available items in shop
- **`user_boosts`** - Active boost effects

### API Routes

#### `GET /api/inventory`
Fetches user's inventory items with shop details.

**Response:**
```json
{
  "items": [
    {
      "id": "uuid",
      "name": "Item Name",
      "description": "Item description",
      "category": "token|cosmetic|avatar|decoration",
      "quantity": 1,
      "rarity": "common|rare|epic|legendary",
      "iconImage": "/path/to/icon.png",
      "imageUrl": "/path/to/image.png",
      "source": "Shop Purchase",
      "usable": true,
      "dateAcquired": "2026-01-20T10:00:00Z",
      "equipped": false,
      "shopItemId": "uuid",
      "shopItemIdString": "item-id",
      "effectType": "gradient",
      "effectColor": "#ff0000",
      "decorationVariant": "variant1",
      "tag": "premium"
    }
  ],
  "totalItems": 5
}
```

#### `POST /api/inventory/use`
Uses, equips, or unequips inventory items.

**Request:**
```json
{
  "itemId": "uuid",
  "action": "use|equip|unequip"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item used successfully",
  "action": "used",
  "consumed": true,
  "boostExpiresAt": "2026-01-20T11:00:00Z"
}
```

#### `GET /api/shop/items`
Fetches all available shop items for inventory population.

### Services

#### `getInventory(userId, cookieStore?)`
Fetches user's inventory from API.

#### `useInventoryItem({ userId, itemId, action })`
Uses/equips/unequips items with different actions:
- **`use`** - Consumes item (tokens, boosts)
- **`equip`** - Equips cosmetic item
- **`unequip`** - Unequips item

#### `addInventoryItem(userId, shopItemId, source?)`
Adds item to user's inventory (for rewards, purchases).

### Hooks

#### `useInventory(userId)`
React hook for fetching inventory with TanStack Query.

```tsx
const { items, totalItems, isLoading, error, refresh } = useInventory(userId);
```

#### `useInventoryItemAction()`
React hook for item actions with optimistic updates.

```tsx
const { useItem, equipItem, unequipItem, isLoading } = useInventoryItemAction();

// Use an item
useItem({ itemId: 'uuid', action: 'use' });

// Equip an item
equipItem('uuid');

// Unequip an item
unequipItem('uuid');
```

### Item Types & Actions

#### Tokens
- **Action**: `use` (consumed)
- **Examples**: Snipe tokens, anti-snipe tokens, username changes
- **Effect**: Applied immediately, item removed from inventory

#### Cosmetics
- **Action**: `equip`/`unequip`
- **Examples**: Name colors, name effects, stickers
- **Effect**: Visual changes, item stays in inventory

#### Avatars
- **Action**: `equip`/`unequip`
- **Examples**: Profile avatars
- **Effect**: Profile picture change, item stays in inventory

#### Decorations
- **Action**: `equip`/`unequip`
- **Examples**: Avatar frames, effects
- **Effect**: Profile decoration, item stays in inventory

#### Boosts
- **Action**: `use` (consumed)
- **Examples**: XP boosts, stat boosts
- **Effect**: Temporary effect, item removed, boost added to `user_boosts`

### Integration Points

#### Battle Pass Rewards
```typescript
// In claim API
if (!reward.name.toLowerCase().includes('snipe')) {
  const inventoryResult = await addInventoryItem(
    user.id, 
    matchingShopItem.id, 
    'battle_pass_reward'
  );
}
```

#### Shop Purchases
```typescript
// In purchase API
await addInventoryItem(userId, shopItemId, 'shop_purchase');
```

#### Gifts
```typescript
// In gift API
await addInventoryItem(recipientId, shopItemId, 'gift');
```

### Features

#### ✅ Real-time Inventory
- Live data from Supabase
- Automatic cache invalidation
- Optimistic updates

#### ✅ Item Management
- Use, equip, unequip actions
- Category-specific behavior
- Rarity-based display

#### ✅ Integration Ready
- Battle pass rewards
- Shop purchases
- Gift system
- Boost system

#### ✅ Type Safety
- Full TypeScript support
- Proper error handling
- Comprehensive logging

#### ✅ Performance
- TanStack Query caching
- Efficient database queries
- Minimal re-renders

### Usage Examples

#### Fetching Inventory
```tsx
function InventoryPage() {
  const { items, isLoading } = useInventory(userId);
  
  if (isLoading) return <InventorySkeleton />;
  
  return (
    <div>
      {items.map(item => (
        <InventoryCard key={item.id} item={item} />
      ))}
    </div>
  );
}
```

#### Using Items
```tsx
function ItemCard({ item }) {
  const { useItem, equipItem, isLoading } = useInventoryItemAction();
  
  const handleAction = () => {
    if (item.category === 'token') {
      useItem({ itemId: item.id, action: 'use' });
    } else {
      equipItem(item.id);
    }
  };
  
  return (
    <button onClick={handleAction} disabled={isLoading}>
      {item.category === 'token' ? 'Use' : 'Equip'}
    </button>
  );
}
```

#### Adding Items (Server-side)
```typescript
// Battle pass reward
await addInventoryItem(userId, shopItemId, 'battle_pass_reward');

// Shop purchase
await addInventoryItem(userId, shopItemId, 'shop_purchase');

// Gift
await addInventoryItem(recipientId, shopItemId, 'gift');
```

### Database Schema

#### user_inventory
```sql
CREATE TABLE user_inventory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  item_id UUID REFERENCES shop_items(id) NOT NULL,
  is_equipped BOOLEAN DEFAULT false,
  purchased_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);
```

#### shop_items
```sql
CREATE TABLE shop_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  item_id VARCHAR UNIQUE NOT NULL,
  title VARCHAR NOT NULL,
  type VARCHAR NOT NULL, -- 'avatar', 'decoration', 'token', etc.
  price_coins INTEGER NOT NULL,
  image_url TEXT,
  description TEXT,
  rarity VARCHAR DEFAULT 'common',
  effect_type VARCHAR,
  effect_color VARCHAR,
  decoration_variant VARCHAR,
  tag VARCHAR,
  is_active BOOLEAN DEFAULT true,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Security

#### RLS Policies
- Users can only view their own inventory
- System can insert items (purchases, rewards)
- Admin can manage all items

#### Validation
- Item ownership verification
- Action validation per item type
- Proper error handling

### Testing

#### API Testing
```bash
# Get inventory
curl -X GET http://localhost:3000/api/inventory

# Use item
curl -X POST http://localhost:3000/api/inventory/use \
  -H "Content-Type: application/json" \
  -d '{"itemId": "uuid", "action": "use"}'
```

#### Integration Testing
- Battle pass claim flow
- Shop purchase flow
- Gift flow
- Item usage flow

This implementation provides a complete, production-ready inventory system with real database integration, proper error handling, and comprehensive features for all item types.
