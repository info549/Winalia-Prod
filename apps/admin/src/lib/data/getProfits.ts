/**
 * Server helper — Profits
 * Single source of truth for profit data fetching.
 */
import {
  mockMatchProfits,
  mockShopProfits,
  mockPremiumProfits,
  mockTipProfits,
  mockTransactionProfits,
} from '@/data/mockData';
import type {
  MatchProfit,
  ShopProfit,
  PremiumProfit,
  TipProfit,
  TransactionProfit,
} from '@/types';

export interface ProfitDataSet {
  matchProfits: MatchProfit[];
  shopProfits: ShopProfit[];
  premiumProfits: PremiumProfit[];
  tipProfits: TipProfit[];
  transactionProfits: TransactionProfit[];
}

export function getProfits(): ProfitDataSet {
  return {
    matchProfits: mockMatchProfits,
    shopProfits: mockShopProfits,
    premiumProfits: mockPremiumProfits,
    tipProfits: mockTipProfits,
    transactionProfits: mockTransactionProfits,
  };
}