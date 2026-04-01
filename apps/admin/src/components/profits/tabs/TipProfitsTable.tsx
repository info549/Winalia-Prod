import React, { useState } from 'react';
import { formatDateTime } from '@/lib/utils';
import { Search } from 'lucide-react';

interface TipProfit {
  tipId: string;
  fromUsername: string;
  toUsername: string;
  tipAmount: number;
  feePercent: number;
  feeAmount: number;
  createdAt: string;
}

interface TipProfitsTableProps {
  profits: TipProfit[];
  totalProfit: number;
}

export function TipProfitsTable({ profits, totalProfit }: TipProfitsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProfits = profits.filter(p => 
    p.fromUsername.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.toUsername.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Tips fee: 10% non-premium, 5% Plus, 0% Premium
          </p>
          <p className="text-lg font-bold text-success-600 dark:text-success-400 mt-1">
            Total: {totalProfit.toFixed(2)} W
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search tips..."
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
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">From</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">To</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fee %</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Profit</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredProfits.map((p) => (
              <tr key={p.tipId} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{p.fromUsername}</td>
                <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{p.toUsername}</td>
                <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{p.tipAmount.toFixed(2)} W</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                    {p.feePercent}%
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-success-600 dark:text-success-400">
                  {p.feeAmount > 0 ? `+${p.feeAmount.toFixed(2)} W` : '-'}
                </td>
                <td className="py-3 px-4 text-gray-500 dark:text-gray-400 text-xs">{formatDateTime(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {filteredProfits.map((p) => (
          <div key={p.tipId} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">From → To</p>
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className="font-medium">{p.fromUsername}</span>
                  <span className="text-gray-400 mx-1">→</span>
                  <span className="font-medium">{p.toUsername}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Profit</p>
                <p className="font-bold text-success-600 dark:text-success-400">
                  {p.feeAmount > 0 ? `+${p.feeAmount.toFixed(2)} W` : '-'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{p.tipAmount.toFixed(2)} W</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">Fee</p>
                <span className="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  {p.feePercent}%
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{formatDateTime(p.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProfits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No tips found</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProfits.length} of {profits.length} tips
        </p>
      </div>
    </div>
  );
}
