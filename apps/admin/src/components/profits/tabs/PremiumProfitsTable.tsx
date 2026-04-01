import React, { useState } from 'react';
import { formatDateTime } from '@/lib/utils';
import { Search } from 'lucide-react';

interface PremiumProfit {
  subscriptionId: string;
  username: string;
  tier: string;
  amount: number;
  createdAt: string;
}

interface PremiumProfitsTableProps {
  profits: PremiumProfit[];
  totalProfit: number;
}

export function PremiumProfitsTable({ profits, totalProfit }: PremiumProfitsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProfits = profits.filter(p => 
    p.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            100% profit on all premium subscriptions
          </p>
          <p className="text-lg font-bold text-success-600 dark:text-success-400 mt-1">
            Total: {totalProfit.toFixed(2)} W
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search subscriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tier</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Profit</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredProfits.map((p) => (
              <tr key={p.subscriptionId} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{p.username}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2.5 py-1 text-xs font-medium rounded-full capitalize ${
                      p.tier === 'premium'
                        ? 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400'
                        : 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400'
                    }`}
                  >
                    {p.tier}
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-success-600 dark:text-success-400">+{p.amount.toFixed(2)} W</td>
                <td className="py-3 px-4 text-gray-500 dark:text-gray-400 text-xs">{formatDateTime(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {filteredProfits.map((p) => (
          <div key={p.subscriptionId} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">User</p>
                <p className="font-medium text-gray-900 dark:text-white">{p.username}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Profit</p>
                <p className="font-bold text-success-600 dark:text-success-400">+{p.amount.toFixed(2)} W</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Tier</p>
              <span
                className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full capitalize ${
                  p.tier === 'premium'
                    ? 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400'
                    : 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400'
                }`}
              >
                {p.tier}
              </span>
            </div>
            <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400">{formatDateTime(p.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProfits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No subscriptions found</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProfits.length} of {profits.length} subscriptions
        </p>
      </div>
    </div>
  );
}
