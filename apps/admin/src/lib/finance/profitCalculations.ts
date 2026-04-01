// Profit calculation utilities

export interface ProfitSummary {
  totalProfits: number;
  matchProfits: number;
  shopProfits: number;
  premiumProfits: number;
  tipProfits: number;
  transactionProfits: number;
}

export interface EnhancedProfitSummary extends ProfitSummary {
  totalTrend: number;
  totalSparkline: number[];
  matchTrend: number;
  matchSparkline: number[];
  shopTrend: number;
  shopSparkline: number[];
  premiumTrend: number;
  premiumSparkline: number[];
  tipTrend: number;
  tipSparkline: number[];
  transactionTrend: number;
  transactionSparkline: number[];
}

// Generate month options for the last 12 months
export function generateMonthOptions() {
  const months = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
      label: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    });
  }
  return months;
}

// Filter data by selected month
export function filterByMonth<T extends { createdAt: string }>(data: T[], selectedMonth: string): T[] {
  if (selectedMonth === 'all') return data;
  return data.filter(item => {
    const itemDate = new Date(item.createdAt);
    const itemMonth = `${itemDate.getFullYear()}-${String(itemDate.getMonth() + 1).padStart(2, '0')}`;
    return itemMonth === selectedMonth;
  });
}

// Calculate profit summary from filtered data
type CommissionItem = { commission: number };
type AmountItem = { amount: number };
type TipFeeItem = { fee?: number; feeAmount?: number };
type TransactionFeeItem = { fee?: number; totalFee?: number };

export function calculateProfitSummary(
  matchProfits: CommissionItem[],
  shopProfits: AmountItem[],
  premiumProfits: AmountItem[],
  tipProfits: TipFeeItem[],
  transactionProfits: TransactionFeeItem[],
): ProfitSummary {
  const matchTotal = matchProfits.reduce((sum, p) => sum + p.commission, 0);
  const shopTotal = shopProfits.reduce((sum, p) => sum + p.amount, 0);
  const premiumTotal = premiumProfits.reduce((sum, p) => sum + p.amount, 0);
  const tipTotal = tipProfits.reduce((sum, p) => sum + (p.fee ?? p.feeAmount ?? 0), 0);
  const transactionTotal = transactionProfits.reduce((sum, p) => sum + (p.fee ?? p.totalFee ?? 0), 0);

  return {
    totalProfits: matchTotal + shopTotal + premiumTotal + tipTotal + transactionTotal,
    matchProfits: matchTotal,
    shopProfits: shopTotal,
    premiumProfits: premiumTotal,
    tipProfits: tipTotal,
    transactionProfits: transactionTotal,
  };
}

// Calculate enhanced profit summary with trends and sparklines
export function calculateEnhancedProfitSummary(
  matchProfits: CommissionItem[],
  shopProfits: AmountItem[],
  premiumProfits: AmountItem[],
  tipProfits: TipFeeItem[],
  transactionProfits: TransactionFeeItem[],
): EnhancedProfitSummary {
  const baseSummary = calculateProfitSummary(
    matchProfits,
    shopProfits,
    premiumProfits,
    tipProfits,
    transactionProfits
  );

  // Mock trend data (in production, calculate from historical data)
  return {
    ...baseSummary,
    totalTrend: 15.3,
    totalSparkline: [850, 920, 880, 950, 1020, 1100, 1150],
    matchTrend: 8.7,
    matchSparkline: [120, 135, 125, 140, 155, 165, 170],
    shopTrend: 22.4,
    shopSparkline: [450, 480, 520, 560, 600, 650, 680],
    premiumTrend: 12.1,
    premiumSparkline: [180, 190, 185, 195, 205, 210, 220],
    tipTrend: 5.8,
    tipSparkline: [45, 48, 50, 52, 55, 58, 60],
    transactionTrend: -3.2,
    transactionSparkline: [55, 52, 50, 48, 47, 45, 43],
  };
}