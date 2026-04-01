import React from 'react';
import { Search, Plus, Minus, Wallet, Filter } from 'lucide-react';
import { EmptyState } from '@/components/common';
import type { UserWallet } from '@/types';

interface WalletsTableProps {
  wallets: UserWallet[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onViewWallet: (wallet: UserWallet) => void;
  onAddBalance: (wallet: UserWallet) => void;
  onRemoveBalance: (wallet: UserWallet) => void;
  onToggleFilters?: () => void;
}

export function WalletsTable({
  wallets,
  searchQuery,
  onSearchChange,
  onViewWallet,
  onAddBalance,
  onRemoveBalance,
  onToggleFilters,
}: WalletsTableProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 dark:border-gray-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search users..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-transparent pl-10 pr-4 text-sm dark:border-gray-800 dark:text-white sm:w-64"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">Sorted by balance (highest first)</p>
          {onToggleFilters && (
            <button
              onClick={onToggleFilters}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors px-3"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">Advanced</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">#</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">User</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Balance</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Admin Added</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Admin Removed</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {wallets.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      illustration={Wallet}
                      label="No wallets found"
                      description={
                        searchQuery
                          ? "No wallets match your search query. Try a different search term."
                          : "No user wallets have been created yet."
                      }
                    />
                  </td>
                </tr>
              ) : (
                wallets.map((wallet, index) => (
                  <tr
                    key={wallet.userId}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{index + 1}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center dark:bg-brand-500/20">
                          <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
                            {wallet.username.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{wallet.username}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{wallet.displayName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-lg text-gray-900 dark:text-white">
                        {wallet.balance.toFixed(2)} W
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`font-medium ${
                          wallet.totalAdded > 0 ? 'text-success-600' : 'text-gray-400 dark:text-gray-500'
                        }`}
                      >
                        {wallet.totalAdded > 0 ? `+${wallet.totalAdded.toFixed(2)}` : '0.00'} W
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`font-medium ${
                          wallet.totalRemoved > 0 ? 'text-error-600' : 'text-gray-400 dark:text-gray-500'
                        }`}
                      >
                        {wallet.totalRemoved > 0 ? `-${wallet.totalRemoved.toFixed(2)}` : '0.00'} W
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onAddBalance(wallet)}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-success-100 hover:bg-success-200 text-success-600 dark:bg-success-900/30 dark:hover:bg-success-900/50 dark:text-success-400"
                          aria-label="Add W-Coins"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onRemoveBalance(wallet)}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-error-100 hover:bg-error-200 text-error-600 dark:bg-error-900/30 dark:hover:bg-error-900/50 dark:text-error-400"
                          aria-label="Remove W-Coins"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onViewWallet(wallet)}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
                          aria-label="View wallet history"
                        >
                          <Wallet className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
