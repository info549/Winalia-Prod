import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

interface WalletStatsProps {
  stats: {
    totalInCirculation: number;
    totalUsers: number;
    totalAdded: number;
    totalRemoved: number;
  };
}

export function WalletStats({ stats }: WalletStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-[#7414FF] to-[#C91FB5] p-5 text-white transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/25 hover:-translate-y-1">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5" />
          <p className="text-sm opacity-90">Total W-Coins in Circulation</p>
        </div>
        <p className="text-3xl font-bold">{stats.totalInCirculation.toFixed(2)} W</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-success-500" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Added (Admin)</p>
        </div>
        <p className="text-2xl font-bold text-success-500">{stats.totalAdded.toFixed(2)} W</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-4 h-4 text-error-500" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Removed (Admin)</p>
        </div>
        <p className="text-2xl font-bold text-error-500">{stats.totalRemoved.toFixed(2)} W</p>
      </div>
    </div>
  );
}
