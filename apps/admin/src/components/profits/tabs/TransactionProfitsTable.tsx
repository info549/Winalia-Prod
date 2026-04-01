import React, { useState } from 'react';
import { formatDateTime } from '@/lib/utils';
import { Search } from 'lucide-react';

interface TransactionProfit {
  transactionId: string;
  username: string;
  amount: number;
  method: string;
  feeFlat: number;
  feePercent: number;
  totalFee: number;
  createdAt: string;
}

interface TransactionProfitsTableProps {
  profits: TransactionProfit[];
  totalProfit: number;
}

export function TransactionProfitsTable({ profits, totalProfit }: TransactionProfitsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProfits = profits.filter(p => 
    p.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.method.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getMethodBadge = (method: string) => {
    const colors: Record<string, string> = {
      'bank_transfer': 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
      'crypto': 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
      'paypal': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400',
    };
    return colors[method] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Withdrawal fees: 1 W + percentage (Bank 2.5%, Crypto 1%, PayPal 5%)
          </p>
          <p className="text-lg font-bold text-success-600 dark:text-success-400 mt-1">
            Total: {totalProfit.toFixed(2)} W
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search withdrawals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Method</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Flat Fee</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">% Fee</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Profit</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredProfits.map((p) => (
              <tr key={p.transactionId} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{p.username}</td>
                <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{p.amount.toFixed(2)} W</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-full capitalize ${getMethodBadge(p.method)}`}>
                    {p.method.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{p.feeFlat} W</td>
                <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{p.feePercent}%</td>
                <td className="py-3 px-4 font-bold text-success-600 dark:text-success-400">+{p.totalFee.toFixed(2)} W</td>
                <td className="py-3 px-4 text-gray-500 dark:text-gray-400 text-xs">{formatDateTime(p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-3">
        {filteredProfits.map((p) => (
          <div key={p.transactionId} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">User</p>
                <p className="font-medium text-gray-900 dark:text-white">{p.username}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Profit</p>
                <p className="font-bold text-success-600 dark:text-success-400">+{p.totalFee.toFixed(2)} W</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Amount</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{p.amount.toFixed(2)} W</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Method</p>
                <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full capitalize ${getMethodBadge(p.method)}`}>
                  {p.method.replace('_', ' ')}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Flat</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{p.feeFlat} W</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">%</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{p.feePercent}%</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{formatDateTime(p.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProfits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No withdrawals found</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProfits.length} of {profits.length} withdrawals
        </p>
      </div>
    </div>
  );
}
