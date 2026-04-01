import React from 'react';
import { formatDateTime } from '@/lib/utils';
import type { UserHistory } from '@/types';

interface MatchesTabProps {
  matches: UserHistory['matches'];
}

export function MatchesTab({ matches }: MatchesTabProps) {
  if (!matches || matches.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No match history available.</p>;
  }

  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900 dark:text-white">Match History</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800">
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Opponent</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Mode</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Wager</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Result</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Profit</th>
            <th className="py-2 text-left text-gray-500 dark:text-gray-400">Date</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m) => (
            <tr key={m.id} className="border-b border-gray-100 dark:border-gray-800">
              <td className="py-2 text-gray-900 dark:text-white">{m.opponentUsername}</td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{m.mode}</td>
              <td className="py-2 text-gray-900 dark:text-white">{m.wager.toFixed(2)} W</td>
              <td className="py-2">
                <span
                  className={`px-2 py-0.5 text-xs rounded-full ${
                    m.result === 'win'
                      ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400'
                      : m.result === 'loss'
                      ? 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-400'
                      : 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400'
                  }`}
                >
                  {m.result}
                </span>
              </td>
              <td className="py-2 text-gray-900 dark:text-white">
                {m.profit ? `+${m.profit.toFixed(2)} W` : '-'}
              </td>
              <td className="py-2 text-gray-500 dark:text-gray-400">{formatDateTime(m.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
