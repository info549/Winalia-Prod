import React from 'react';
import { Gamepad2, ShoppingBag, Crown, Gift, ArrowUpFromLine, TrendingUp } from 'lucide-react';
import { OverviewSection } from './tabs/OverviewSection';
import { MatchProfitsTable } from './tabs/MatchProfitsTable';
import { ShopProfitsTable } from './tabs/ShopProfitsTable';
import { PremiumProfitsTable } from './tabs/PremiumProfitsTable';
import { TipProfitsTable } from './tabs/TipProfitsTable';
import { TransactionProfitsTable } from './tabs/TransactionProfitsTable';
import type { ProfitSummary } from '@/lib/finance/profitCalculations';

export type ProfitTab = 'overview' | 'matches' | 'shop' | 'premium' | 'tips' | 'transactions';

interface ProfitTabsProps {
  activeTab: ProfitTab;
  onTabChange: (tab: ProfitTab) => void;
  summary: ProfitSummary;
  matchProfits: any[];
  shopProfits: any[];
  premiumProfits: any[];
  tipProfits: any[];
  transactionProfits: any[];
}

const tabs = [
  { id: 'overview' as ProfitTab, label: 'Overview', icon: TrendingUp },
  { id: 'matches' as ProfitTab, label: 'Matches (5%)', icon: Gamepad2 },
  { id: 'shop' as ProfitTab, label: 'Shop (100%)', icon: ShoppingBag },
  { id: 'premium' as ProfitTab, label: 'Premium (100%)', icon: Crown },
  { id: 'tips' as ProfitTab, label: 'Tips (0-10%)', icon: Gift },
  { id: 'transactions' as ProfitTab, label: 'Withdrawals', icon: ArrowUpFromLine },
];

export function ProfitTabs({
  activeTab,
  onTabChange,
  summary,
  matchProfits,
  shopProfits,
  premiumProfits,
  tipProfits,
  transactionProfits,
}: ProfitTabsProps) {
  const getProfitAmount = (tabId: ProfitTab): string => {
    switch (tabId) {
      case 'overview':
        return summary.totalProfits.toFixed(2);
      case 'matches':
        return summary.matchProfits.toFixed(2);
      case 'shop':
        return summary.shopProfits.toFixed(2);
      case 'premium':
        return summary.premiumProfits.toFixed(2);
      case 'tips':
        return summary.tipProfits.toFixed(2);
      case 'transactions':
        return summary.transactionProfits.toFixed(2);
      default:
        return '';
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm">
      <div className="border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
        <div className="flex">
          {tabs.map((tab) => {
            const profitAmount = getProfitAmount(tab.id);
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`group relative flex flex-col items-start gap-1 px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 ${
                  isActive
                    ? 'text-brand-600 dark:text-brand-400 border-brand-500 bg-brand-50/50 dark:bg-brand-900/20'
                    : 'text-gray-600 dark:text-gray-400 border-transparent hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <tab.icon className={`w-4 h-4 transition-transform ${
                    isActive ? 'scale-110' : 'group-hover:scale-105'
                  }`} />
                  <span>{tab.label}</span>
                </div>
                {profitAmount && (
                  <span className={`text-xs font-semibold ${
                    isActive 
                      ? 'text-success-600 dark:text-success-400' 
                      : 'text-gray-500 dark:text-gray-500 group-hover:text-success-600 dark:group-hover:text-success-400'
                  }`}>
                    {profitAmount} W
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6">
        <div className="animate-fadeIn">
          {activeTab === 'overview' && (
            <OverviewSection matchProfits={matchProfits} premiumProfits={premiumProfits} />
          )}

          {activeTab === 'matches' && (
            <MatchProfitsTable profits={matchProfits} totalProfit={summary.matchProfits} />
          )}

          {activeTab === 'shop' && (
            <ShopProfitsTable profits={shopProfits} totalProfit={summary.shopProfits} />
          )}

          {activeTab === 'premium' && (
            <PremiumProfitsTable profits={premiumProfits} totalProfit={summary.premiumProfits} />
          )}

          {activeTab === 'tips' && (
            <TipProfitsTable profits={tipProfits} totalProfit={summary.tipProfits} />
          )}

          {activeTab === 'transactions' && (
            <TransactionProfitsTable profits={transactionProfits} totalProfit={summary.transactionProfits} />
          )}
        </div>
      </div>
    </div>
  );
}
