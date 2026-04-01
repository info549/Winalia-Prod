/**
 * Rank calculation and division system
 */

// Division thresholds based on points
export const DIVISION_THRESHOLDS: Record<string, number> = {
  Bronze: 0,
  Silver: 1000,
  Gold: 2000,
  Platinum: 3000,
  Diamond: 4000,
  Elite: 5000,
};

/**
 * Get division based on points
 */
export function getDivisionByPoints(points: number): string {
  const divisions = Object.entries(DIVISION_THRESHOLDS)
    .sort(([,a], [,b]) => b - a); // Sort descending
  
  for (const [division, threshold] of divisions) {
    if (points >= threshold) {
      return division;
    }
  }
  return 'Bronze';
}

/**
 * Calculate rank change and trend
 */
export function calculateRankChange(currentRank: number, previousRank: number): {
  change: number;
  trend: 'up' | 'down' | 'same';
} {
  if (currentRank === previousRank) {
    return { change: 0, trend: 'same' };
  }
  
  const change = previousRank - currentRank; // Positive = moved up in rank
  return {
    change: Math.abs(change),
    trend: change > 0 ? 'up' : 'down',
  };
}

/**
 * Update player division based on current points
 */
export function updatePlayerDivision(points: number): string {
  return getDivisionByPoints(points);
}
