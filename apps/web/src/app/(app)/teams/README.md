# Teams Page - Component Architecture

## Overview

The teams page has been refactored for consistency, modularity, and maintainability. All animations use `useAccessibleVariants`, hover effects are standardized, and components are extracted for reusability.

## Extracted Components

### 1. TeamCard (`components/(app)/teams/TeamCard.tsx`)
Displays a public team in the browse teams grid.

**Props:**
- `id`, `name`, `tag`, `logo`, `members`, `rank`, `wins`, `recruiting`
- `onViewClick`: Callback when view button is clicked

**Features:**
- Hover animation (lifts card up)
- Gradient background with border
- Stats grid (members, wins, rank)
- View button with icon
- Ring animation on logo hover

### 2. PendingInviteCard (`components/(app)/teams/PendingInviteCard.tsx`)
Displays a team invitation with accept/decline actions.

**Props:**
- `id`, `teamName`, `invitedBy`, `date`
- `onAccept`, `onDecline`: Action callbacks

**Features:**
- Shield icon with gradient background
- Accept/decline buttons with hover animations
- Responsive layout (stacks on mobile)

### 3. TeamMemberCard (`components/(app)/teams/TeamMemberCard.tsx`)
Displays a team member with optional remove button.

**Props:**
- `id`, `username`, `role`, `avatar`
- `onRemove`: Optional remove callback
- `showRemoveButton`: Toggle remove button visibility

**Features:**
- Avatar with ring border
- Role display
- Hover scale animation
- Optional remove button

### 4. PlayerSearchItem (`components/(app)/teams/PlayerSearchItem.tsx`)
Displays a player in search results with add button.

**Props:**
- `id`, `name`, `username`, `avatar`, `role`
- `onAdd`: Callback when add button is clicked
- `disabled`: Optional disabled state

**Features:**
- Avatar with player info
- Add button with gradient
- Hover animations
- Disabled state support

### 5. SelectedPlayerChip (`components/(app)/teams/SelectedPlayerChip.tsx`)
Displays a selected player as a chip with remove button.

**Props:**
- `id`, `name`, `username`, `avatar`
- `onRemove`: Callback when remove button is clicked
- `disabled`: Optional disabled state

**Features:**
- Compact chip design
- Avatar thumbnail
- Remove button with hover animation
- Entry/exit animations

### 6. PendingTeamCard (`components/(app)/teams/PendingTeamCard.tsx`)
Displays a team pending approval.

**Props:**
- `id`, `name`, `members`

**Features:**
- Pending badge
- Member count display
- Hover animation

## Animation Consistency

All animations now use `useAccessibleVariants()` from `@/constants/(app)/animations`:

```typescript
const variants = useAccessibleVariants();

// Usage examples:
variants.fadeInUp(delay)      // Fade in with upward motion
variants.staggerContainer     // Container for staggered children
variants.scaleIn(delay)       // Scale in animation
```

### Animation Patterns

**Page Header:**
```tsx
<motion.div 
  initial="hidden"
  animate="visible"
  variants={variants.fadeInUp(0)}
>
```

**Grid Items:**
```tsx
<motion.div
  variants={variants.staggerContainer}
  initial="hidden"
  animate="visible"
>
  {items.map((item, index) => (
    <motion.div key={item.id} variants={variants.fadeInUp(index * 2)}>
      <Component {...item} />
    </motion.div>
  ))}
</motion.div>
```

**Hover Effects:**
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

## Hover Effects

All hover effects are standardized with consistent timing:

- **Cards**: `y: -4` translation, `duration: 0.2s`
- **Buttons**: `scale: 1.02-1.05` on hover, `scale: 0.95-0.98` on tap
- **Backgrounds**: `transition-colors duration-200`
- **Rings/Borders**: Smooth color transitions

## Grid Consistency

**Teams Grid:**
```tsx
className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
```

**Pending Teams Grid:**
```tsx
className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
```

**Avatar Selection Grid:**
```tsx
className="grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
```

## Light/Dark Mode Support

All components support light/dark mode with consistent patterns:

**Backgrounds:**
- Light: `bg-white`, `bg-gray-50`
- Dark: `bg-gradient-to-b from-[#0d111f] to-[#080c18]`

**Borders:**
- Light: `border-gray-200`
- Dark: `border-white/5` or `border-white/10`

**Text:**
- Primary: `text-gray-900 dark:text-white`
- Secondary: `text-gray-600 dark:text-white/60`
- Tertiary: `text-gray-500 dark:text-white/50`

**Interactive Elements:**
- Hover backgrounds: `hover:bg-white/10`
- Focus rings: `focus:ring-winalia-violet/50`

## Modal Patterns

All modals follow consistent patterns:

**Backdrop:**
```tsx
<motion.div
  className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
  variants={variants.fadeInUp(0)}
  initial="hidden"
  animate="visible"
  exit="hidden"
  onClick={handleClose}
>
```

**Modal Content:**
```tsx
<motion.div
  variants={variants.fadeInUp(12)}
  className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d111f] to-[#080c18] p-6 shadow-2xl"
  onClick={(e) => e.stopPropagation()}
>
```

**Close Button:**
```tsx
<button
  type="button"
  onClick={handleClose}
  className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
>
  <X className="h-4 w-4" />
</button>
```

## Input Patterns

**Search Input:**
```tsx
<div className="relative">
  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
  <input
    type="text"
    className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/50 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/50 transition-colors duration-200"
  />
</div>
```

**Text Input:**
```tsx
<input
  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/40 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/60"
/>
```

## Button Patterns

**Primary Button (Gradient):**
```tsx
<button className="rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90">
```

**Secondary Button:**
```tsx
<button className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/5">
```

**Icon Button:**
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="rounded-full bg-white/10 p-1 hover:bg-white/20"
>
```

## Usage Example

```tsx
import TeamCard from '@/components/(app)/teams/TeamCard';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export default function TeamsPage() {
  const variants = useAccessibleVariants();
  
  return (
    <motion.div
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {teams.map((team, index) => (
        <motion.div key={team.id} variants={variants.fadeInUp(index * 2)}>
          <TeamCard
            {...team}
            onViewClick={() => handleViewTeam(team.id)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
```

## Benefits

✅ **Consistency**: All animations, hover effects, and transitions are standardized
✅ **Modularity**: Components are reusable across the application
✅ **Maintainability**: Changes to component styles update everywhere
✅ **Accessibility**: Uses `useAccessibleVariants` for reduced motion support
✅ **Performance**: Optimized animations with proper timing
✅ **Responsive**: All components adapt to mobile, tablet, and desktop
✅ **Dark Mode**: Full light/dark mode support throughout

## Future Enhancements

- Add loading states for async operations
- Implement error boundaries for modals
- Add keyboard navigation for search results
- Implement virtual scrolling for large team lists
- Add team statistics charts
- Implement real-time team status updates
