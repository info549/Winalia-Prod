/**
 * Finance calculation utilities for the admin panel
 */

export interface MatchProfit {
  matchId: string;
  wager: number;
  commission: number;
  profit: number;
}

export interface TransactionFees {
  amount: number;
  feePercent: number;
  feeAmount: number;
  netAmount: number;
}

/**
 * Calculate match commission (5% of wager)
 */
export function calculateMatchCommission(wager: number): number {
  return wager * 0.05;
}

/**
 * Calculate match profit details
 */
export function calculateMatchProfit(wager: number): MatchProfit {
  const commission = calculateMatchCommission(wager);
  return {
    matchId: '',
    wager,
    commission,
    profit: commission,
  };
}

/**
 * Calculate transaction fees
 */
export function calculateTransactionFees(
  amount: number,
  feePercent: number
): TransactionFees {
  const feeAmount = amount * (feePercent / 100);
  const netAmount = amount - feeAmount;
  
  return {
    amount,
    feePercent,
    feeAmount,
    netAmount,
  };
}

/**
 * Calculate tip profit (0-10% fee)
 */
export function calculateTipProfit(tipAmount: number, feePercent: number): number {
  if (feePercent < 0 || feePercent > 10) {
    throw new Error('Tip fee percent must be between 0 and 10');
  }
  return tipAmount * (feePercent / 100);
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, currency: string = '€'): string {
  return `${currency}${amount.toFixed(2)}`;
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Calculate total revenue from multiple sources
 */
export interface RevenueBreakdown {
  matches: number;
  shop: number;
  premium: number;
  tips: number;
  transactions: number;
  total: number;
}

export function calculateTotalRevenue(breakdown: Omit<RevenueBreakdown, 'total'>): RevenueBreakdown {
  const total = breakdown.matches + breakdown.shop + breakdown.premium + breakdown.tips + breakdown.transactions;
  return { ...breakdown, total };
}