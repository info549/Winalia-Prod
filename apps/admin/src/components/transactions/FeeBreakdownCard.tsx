import React from 'react';
import type { FeeBreakdown } from '@/lib/finance';

interface FeeBreakdownCardProps {
  amount: number;
  feeBreakdown: FeeBreakdown;
  currency?: string;
}

export function FeeBreakdownCard({
  amount,
  feeBreakdown,
  currency = 'EUR',
}: FeeBreakdownCardProps) {
  return (
    <div className="rounded-lg border border-warning-200 bg-warning-50 p-4 dark:border-warning-800 dark:bg-warning-900/20">
      <h4 className="font-medium text-warning-800 dark:text-warning-300 mb-3">Fee Breakdown</h4>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-warning-700 dark:text-warning-400">Requested Amount:</span>
          <span className="font-medium text-warning-900 dark:text-warning-200">
            {currency === 'EUR' ? '€' : ''}{amount.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-warning-700 dark:text-warning-400">Flat Fee:</span>
          <span className="font-medium text-warning-900 dark:text-warning-200">
            {currency === 'EUR' ? '€' : ''}{feeBreakdown.flatFee.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-warning-700 dark:text-warning-400">Percentage Fee:</span>
          <span className="font-medium text-warning-900 dark:text-warning-200">
            {currency === 'EUR' ? '€' : ''}{feeBreakdown.percentFee.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between pt-2 border-t border-warning-300 dark:border-warning-700">
          <span className="text-warning-700 dark:text-warning-400">Total Fee:</span>
          <span className="font-medium text-warning-900 dark:text-warning-200">
            {currency === 'EUR' ? '€' : ''}{feeBreakdown.totalFee.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between pt-2 border-t border-warning-300 dark:border-warning-700">
          <span className="font-bold text-warning-800 dark:text-warning-300">Net Amount:</span>
          <span className="font-bold text-lg text-warning-900 dark:text-warning-100">
            {currency === 'EUR' ? '€' : ''}{feeBreakdown.netAmount.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
