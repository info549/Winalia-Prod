import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';
import { DollarSign, Gamepad2, ShoppingBag, Crown, Gift } from 'lucide-react';
import type { ProfitSummary } from '@/lib/finance/profitCalculations';

interface ProfitSummaryCardsProps {
  summary: ProfitSummary;
}

export function ProfitSummaryCards({ summary }: ProfitSummaryCardsProps) {
  return (
    <GridWrapper preset="wide">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-success-500 to-success-600 p-5 text-white col-span-1 sm:col-span-3 lg:col-span-2 transition-all duration-300 hover:shadow-lg hover:shadow-success-500/25 hover:-translate-y-1">
        <div className="flex items-center gap-2 mb-2">
          <DollarSign className="w-5 h-5" />
          <p className="text-sm opacity-90">Total Profits</p>
        </div>
        <p className="text-3xl font-bold">{summary.totalProfits.toFixed(2)} W</p>
      </div>
      
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2 mb-1">
          <Gamepad2 className="w-4 h-4 text-brand-500" />
          <p className="text-xs text-gray-500 dark:text-gray-400">Matches</p>
        </div>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{summary.matchProfits.toFixed(2)} W</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">5% commission</p>
      </div>
      
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2 mb-1">
          <ShoppingBag className="w-4 h-4 text-brand-500" />
          <p className="text-xs text-gray-500 dark:text-gray-400">Shop</p>
        </div>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{summary.shopProfits.toFixed(2)} W</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">100% profit</p>
      </div>
      
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2 mb-1">
          <Crown className="w-4 h-4 text-warning-500" />
          <p className="text-xs text-gray-500 dark:text-gray-400">Premium</p>
        </div>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{summary.premiumProfits.toFixed(2)} W</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">100% profit</p>
      </div>
      
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2 mb-1">
          <Gift className="w-4 h-4 text-pink-500" />
          <p className="text-xs text-gray-500 dark:text-gray-400">Tips</p>
        </div>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{summary.tipProfits.toFixed(2)} W</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">0-10% fee</p>
      </div>
    </GridWrapper>
  );
}
