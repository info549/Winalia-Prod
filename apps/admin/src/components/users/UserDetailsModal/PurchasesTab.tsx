import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDateTime } from '@/lib/utils';
import type { UserHistory } from '@/types';

interface PurchasesTabProps {
  purchases: UserHistory['purchases'];
}

export function PurchasesTab({ purchases }: PurchasesTabProps) {
  if (!purchases || purchases.length === 0) {
    return (
      <EmptyState
        illustration={ShoppingBag}
        label="No purchases yet"
        description="This user hasn't made any shop or premium purchases."
      />
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900 dark:text-white">Shop & Premium Purchases</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800">
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Item</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Type</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Amount</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Date</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((p) => (
            <tr key={p.id} className="border-b border-gray-100 dark:border-gray-800">
              <td className="py-2 text-gray-900 dark:text-white">{p.itemName}</td>
              <td className="py-2">
                <span
                  className={`px-2 py-0.5 text-xs rounded-full ${
                    p.itemType === 'premium'
                      ? 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400'
                      : 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
                  }`}
                >
                  {p.itemType}
                </span>
              </td>
              <td className="py-2 text-gray-900 dark:text-white">{p.amount.toFixed(2)} W</td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{formatDateTime(p.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
