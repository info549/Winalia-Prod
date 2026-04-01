import React from 'react';
import { Gift } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDateTime } from '@/lib/utils';
import type { UserHistory } from '@/types';

interface TipsTabProps {
  tips: UserHistory['tips'];
}

export function TipsTab({ tips }: TipsTabProps) {
  if (!tips || tips.length === 0) {
    return (
      <EmptyState
        illustration={Gift}
        label="No tips sent"
        description="This user hasn't sent any tips to other players."
      />
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900 dark:text-white">Tips Sent</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800">
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">To</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Amount</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Fee</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Date</th>
          </tr>
        </thead>
        <tbody>
          {tips.map((t) => (
            <tr key={t.id} className="border-b border-gray-100 dark:border-gray-800">
              <td className="py-2 text-gray-900 dark:text-white">{t.toUsername}</td>
              <td className="py-2 text-gray-900 dark:text-white">{t.amount.toFixed(2)} W</td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{t.fee.toFixed(2)} W</td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{formatDateTime(t.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
