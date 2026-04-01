// Fee structure for withdrawals
export const WITHDRAWAL_FEES = {
  'Bank Transfer': { flat: 1, percent: 2.5 },
  'Crypto': { flat: 1, percent: 1 },
  'Crypto (USDT)': { flat: 1, percent: 1 },
  'Crypto (BTC)': { flat: 1, percent: 1 },
  'PayPal': { flat: 1, percent: 5 },
} as const;

export interface FeeBreakdown {
  flatFee: number;
  percentFee: number;
  totalFee: number;
  netAmount: number;
}

/**
 * Calculate withdrawal fees based on amount and payment method
 */
export function calculateWithdrawalFee(
  amount: number,
  method: string
): FeeBreakdown {
  const feeConfig = WITHDRAWAL_FEES[method as keyof typeof WITHDRAWAL_FEES] || { flat: 1, percent: 2.5 };
  const flatFee = feeConfig.flat;
  const percentFee = (amount * feeConfig.percent) / 100;
  const totalFee = flatFee + percentFee;
  const netAmount = amount - totalFee;
  
  return { flatFee, percentFee, totalFee, netAmount };
}

/**
 * Get fee configuration for a payment method
 */
export function getFeeConfig(method: string) {
  return WITHDRAWAL_FEES[method as keyof typeof WITHDRAWAL_FEES] || { flat: 1, percent: 2.5 };
}

/**
 * Format fee percentage for display
 */
export function formatFeePercent(percent: number): string {
  return `${percent}%`;
}