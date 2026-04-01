/**
 * Centralized Focus Ring Styles
 * Consistent focus indicators using semantic theme variables
 */

/**
 * Standard focus ring for form inputs
 * Uses brand color with proper contrast
 */
export const focusRingInput = 'focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:border-brand-400 dark:focus:ring-brand-400/20';

/**
 * Focus ring for buttons and interactive elements
 * Slightly more prominent than input focus
 */
export const focusRingButton = 'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-brand-400 dark:focus:ring-offset-gray-900';

/**
 * Focus ring for cards and larger interactive areas
 * Subtle but visible
 */
export const focusRingCard = 'focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:focus:ring-brand-400/30';

/**
 * Focus visible (keyboard only)
 * Only shows focus ring when using keyboard navigation
 */
export const focusVisible = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400 dark:focus-visible:ring-offset-gray-900';

/**
 * Get focus ring classes based on element type
 */
export function getFocusRing(type: 'input' | 'button' | 'card' | 'visible' = 'input'): string {
  switch (type) {
    case 'input':
      return focusRingInput;
    case 'button':
      return focusRingButton;
    case 'card':
      return focusRingCard;
    case 'visible':
      return focusVisible;
    default:
      return focusRingInput;
  }
}