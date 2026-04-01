/**
 * Touch Target Utilities
 * WCAG 2.5.5 requires interactive elements to have ≥44×44px touch targets.
 * These constants provide consistent, composable class strings for all
 * interactive elements across the admin panel.
 *
 * Usage:
 *   import { touchTarget, touchMenu } from '@/lib/ui';
 *   <button className={`${touchTarget.icon} rounded-lg ...`}>
 */

/**
 * Core touch target — the minimum 44×44px constraint.
 * Apply to ANY interactive element that doesn't already meet the threshold.
 */
export const TOUCH_MIN = 'min-w-[44px] min-h-[44px]';

/**
 * Pre-composed class strings for common interactive patterns.
 * Each includes the 44px minimum plus layout helpers.
 */
export const touchTarget = {
  /** Icon-only button (table actions, close buttons, toggles) */
  icon: `${TOUCH_MIN} inline-flex items-center justify-center`,

  /** Icon button with visible text label beside it */
  iconLabel: `${TOUCH_MIN} inline-flex items-center gap-1.5`,

  /** Full-width menu/dropdown item row */
  menuItem: `${TOUCH_MIN} w-full flex items-center gap-3 px-3 text-left`,

  /** Compact grid button (e.g. quick-action tiles in dropdowns) */
  tile: `${TOUCH_MIN} flex flex-col items-center justify-center gap-1`,
} as const;

/**
 * Spacing between adjacent interactive elements.
 * WCAG recommends ≥8px between touch targets.
 */
export const touchGap = {
  /** Tight row of icon buttons (table action cells) — 4px gap */
  tight: 'gap-1',
  /** Default spacing between buttons — 8px gap */
  default: 'gap-2',
  /** Comfortable spacing for stacked menu items — 4px gap */
  menu: 'gap-1',
} as const;

/**
 * Helper to compose a touch-safe icon button class string.
 * Merges the base touch target with optional extras.
 */
export function iconButton(...extras: string[]): string {
  return [touchTarget.icon, ...extras].filter(Boolean).join(' ');
}