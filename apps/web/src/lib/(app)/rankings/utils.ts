/**
 * Rankings utilities - safe for client and server use
 * This file contains no server-only imports
 */

// Division badge mapping
export const DIVISION_BADGE_MAP: Record<string, string> = {
  Elite: '/Ranks/PremiumBadges/png/master.png',
  Diamond: '/Ranks/PremiumBadges/png/diamond.png',
  Platinum: '/Ranks/PremiumBadges/png/platinum.png',
  Gold: '/Ranks/PremiumBadges/png/gold.png',
  Silver: '/Ranks/PremiumBadges/png/silver.png',
  Bronze: '/Ranks/PremiumBadges/png/bronze.png',
};

/**
 * Get division badge image source
 */
export function getDivisionBadgeSrc(division: string): string {
  const normalized = division.split(' ')[0];
  return DIVISION_BADGE_MAP[division] ?? DIVISION_BADGE_MAP[normalized] ?? DIVISION_BADGE_MAP.Bronze;
}
