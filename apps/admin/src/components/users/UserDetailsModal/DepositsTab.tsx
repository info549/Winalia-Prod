import React from 'react';
import { Wallet } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import type { UserHistory } from '@/types';

interface DepositsTabProps {
  deposits: UserHistory['deposits'];
  onAddWCoins: () => void;
}

export function DepositsTab({ deposits, onAddWCoins }: DepositsTabProps) {
  if (!deposits || deposits.length === 0) {
    return (
      <EmptyState
        illustration={Wallet}
        label="No deposits yet"
        description="This user hasn't made any deposits. You can manually add W-Coins to their account."
        actionLabel="Add W-Coins"
        onAction={onAddWCoins}
      />
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900 dark:text-white">Deposit History</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800">
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Amount</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">W-Coins</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Method</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Status</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Date</th>
          </tr>
        </thead>
        <tbody>
          {deposits.map((d) => (
            <tr key={d.id} className="border-b border-gray-100 dark:border-gray-800">
              <td className="py-2 text-gray-900 dark:text-white">€{d.amount.toFixed(2)}</td>
              <td className="py-2 text-gray-900 dark:text-white">{d.wCoins} W</td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{d.paymentMethod}</td>
              <td className="py-2">
                <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusColor(d.status)}`}>
                  {d.status}
                </span>
              </td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{formatDateTime(d.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
