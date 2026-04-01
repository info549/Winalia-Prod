# Shop Page - Component Architecture

## Overview
The shop page has been refactored into modular, reusable components with consistent animations, hover effects, and styling.

## Extracted Components

### Core Components

#### 1. **PriceBadge** (`components/(app)/shop/PriceBadge.tsx`)
- Animated price display with coin icon
- Consistent gradient background
- Coin rotation animation on hover
- Used across all product cards

#### 2. **GiftButton** (`components/(app)/shop/GiftButton.tsx`)
- Gift icon button with entrance animation
- Hover/tap interactions
- Positioned absolutely on product cards
- Consistent across all giftable items

#### 3. **CategoryTab** (`components/(app)/shop/CategoryTab.tsx`)
- Filter category buttons
- Active/inactive states
- Hover scale animation
- Light/dark mode support

#### 4. **BattlePassCard** (`components/(app)/shop/BattlePassCard.tsx`)
- Hero banner for Battle Pass promotion
- Preview items display
- Purchase button with hover animation
- Gradient background

### Product Card Components

#### 5. **AvatarCard** (`components/(app)/shop/AvatarCard.tsx`)
- Avatar display with rarity badge
- Hover-revealed price badge
- Gift button integration
- Rarity color coding (Legendary/Epic/Mythical)

#### 6. **TeamAvatarCard** (`components/(app)/shop/TeamAvatarCard.tsx`)
- Team avatar display
- Simpler layout than regular avatars
- Hover-revealed price badge
- Gift button integration

#### 7. **NameColorCard** (`components/(app)/shop/NameColorCard.tsx`)
- Color swatch with price
- Contrast text color calculation
- Inline price display (no hover)
- Compact design

#### 8. **NameEffectCard** (`components/(app)/shop/NameEffectCard.tsx`)
- Animated text effect preview
- 5 effect types: Gradient Shift, Neon Pulse, Holographic, Cosmic Drift, Flame Wave
- Hover-revealed price badge
- Live animation preview

#### 9. **DecorationCard** (`components/(app)/shop/DecorationCard.tsx`)
- Decoration preview integration
- Hover-revealed price badge
- Gift button integration
- Name display below

#### 10. **BoostCard** (`components/(app)/shop/BoostCard.tsx`)
- Gameplay boost items
- Image with dark background
- Optional tag display
- Hover-revealed price badge
- Gift button integration

## Animation Patterns

### Consistent Variants
All product cards use the same motion variants:
- **rest**: Initial state
- **hover**: Hover state with revealed price badge
- **whileTap**: Scale down on click (0.98)

### Price Badge Animation
- **Opacity**: 0 → 1
- **Scale**: 0.9 → 1
- **Height**: 0 → auto
- **Margin**: 0 → 8px
- **Duration**: 0.4s with custom easing

### Coin Icon Animation
- **Rotate**: 0 → -10 → 10 → 0
- **Scale**: 1 → 1.1 → 1.1 → 1
- **Opacity**: 0 → 1
- **Duration**: 0.5s with 0.1s delay

### Gift Button Animation
- **Initial**: scale: 0, rotate: -180
- **Animate**: scale: 1, rotate: 0
- **Hover**: scale: 1.1, rotate: 5
- **Tap**: scale: 0.95

## Styling Consistency

### Colors
- **Primary Gradient**: `from-[#b35dff] via-[#a043ff] to-[#ff5bb0]`
- **Price Badge**: `linear-gradient(90deg, #8b5bff 0%, #a043ff 50%, #d85bb0 100%)`
- **Rarity Colors**:
  - Legendary: `text-amber-300`
  - Epic: `text-purple-300`
  - Mythical: `text-pink-300`

### Borders
- Default: `border-white/10`
- Hover: `border-white/20`
- Active category: `bg-winalia-violet`

### Shadows
- Cards: `shadow-lg`
- Price badge: `shadow-[0_8px_24px_rgba(0,0,0,0.45)]`
- Battle Pass: `shadow-[0_20px_45px_rgba(137,62,255,0.35)]`

## Light/Dark Mode Support

All components support light/dark mode through Tailwind's `dark:` prefix:
- Background colors adapt to theme
- Text colors maintain proper contrast
- Borders adjust opacity for visibility
- Gradients remain consistent across themes

## Usage Example

```tsx
import AvatarCard from '@/components/(app)/shop/AvatarCard';
import PriceBadge from '@/components/(app)/shop/PriceBadge';
import CategoryTab from '@/components/(app)/shop/CategoryTab';

// Avatar Card
<AvatarCard
  name="Drake"
  image="/Avatars 2/Legendary/Drake.png"
  rarity="Legendary"
  price="850"
  onClick={() => handlePurchase()}
  onGiftClick={(e) => handleGift(e)}
/>

// Category Tab
<CategoryTab
  category="Cosmetics"
  isActive={activeCategory === 'Cosmetics'}
  onClick={() => setActiveCategory('Cosmetics')}
/>
```

## Benefits

✅ **Modularity**: Each component is self-contained and reusable  
✅ **Consistency**: All animations and styles follow the same patterns  
✅ **Maintainability**: Changes to card behavior only need updates in one place  
✅ **Type Safety**: Full TypeScript coverage with proper prop types  
✅ **Performance**: Optimized animations with proper transitions  
✅ **Accessibility**: ARIA labels and keyboard navigation support  
✅ **Responsive**: Mobile-first design with responsive grids  

## Next Steps for Backend Integration

1. Replace mock data with API calls
2. Add loading states for product grids
3. Implement real purchase/gift functionality
4. Add error handling for failed transactions
5. Integrate with user balance/inventory system
