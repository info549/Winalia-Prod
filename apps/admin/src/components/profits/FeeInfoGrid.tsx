import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';
import { Gamepad2, ShoppingBag, Crown, Gift, ArrowUpFromLine, Info } from 'lucide-react';

export function FeeInfoGrid() {
  const feeItems = [
    {
      icon: Gamepad2,
      title: 'Match Commission',
      description: '5% of wager amount',
      detail: 'Earned on every cash match wager',
      color: 'text-brand-600 dark:text-brand-400',
      bg: 'bg-brand-100 dark:bg-brand-500/20',
    },
    {
      icon: ShoppingBag,
      title: 'Shop Sales',
      description: '100% profit',
      detail: 'Digital goods - full revenue',
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-500/20',
    },
    {
      icon: Crown,
      title: 'Premium Subscriptions',
      description: '100% profit',
      detail: 'Recurring monthly revenue',
      color: 'text-warning-600 dark:text-warning-400',
      bg: 'bg-warning-100 dark:bg-warning-500/20',
    },
    {
      icon: Gift,
      title: 'Tips Fee',
      description: '0-10% variable',
      detail: '10% non-premium, 5% Plus, 0% Premium',
      color: 'text-pink-600 dark:text-pink-400',
      bg: 'bg-pink-100 dark:bg-pink-500/20',
    },
    {
      icon: ArrowUpFromLine,
      title: 'Withdrawal Fee',
      description: '1W + 1-5%',
      detail: 'Method-based: Bank 2.5%, Crypto 1%, PayPal 5%',
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-500/20',
    },
  ];

  return (
    <div className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40">
          <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">Fee Structure Overview</h3>
      </div>
      <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
        Understanding how profits are generated across different revenue streams
      </p>
      <GridWrapper preset="compact" gap="md">
        {feeItems.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-start gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.bg} flex-shrink-0`}>
                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{item.title}</h4>
                <p className="text-sm font-medium text-success-600 dark:text-success-400 mb-1">{item.description}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </GridWrapper>
    </div>
  );
}
