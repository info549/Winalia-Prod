import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Filter } from 'lucide-react';

interface WalletFilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    minBalance: string;
    maxBalance: string;
    hasAdded: string;
    hasRemoved: string;
    sortBy: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export function WalletFilterPanel({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onClearFilters,
}: WalletFilterPanelProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const modalContent = (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[999999] transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[9999999] flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Advanced Filters
              </h2>
            </div>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
              aria-label="Close filters"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Balance Range */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Balance Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Min Balance
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={filters.minBalance}
                  onChange={(e) => onFilterChange('minBalance', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Max Balance
                </label>
                <input
                  type="number"
                  placeholder="∞"
                  value={filters.maxBalance}
                  onChange={(e) => onFilterChange('maxBalance', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Transaction Type */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Admin Transactions
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasAdded"
                  value="all"
                  checked={filters.hasAdded === 'all'}
                  onChange={(e) => onFilterChange('hasAdded', e.target.value)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">All Users</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasAdded"
                  value="yes"
                  checked={filters.hasAdded === 'yes'}
                  onChange={(e) => onFilterChange('hasAdded', e.target.value)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Has Admin Added</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasAdded"
                  value="no"
                  checked={filters.hasAdded === 'no'}
                  onChange={(e) => onFilterChange('hasAdded', e.target.value)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">No Admin Added</span>
              </label>
            </div>
          </div>

          {/* Has Removed */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Admin Removals
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasRemoved"
                  value="all"
                  checked={filters.hasRemoved === 'all'}
                  onChange={(e) => onFilterChange('hasRemoved', e.target.value)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">All Users</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasRemoved"
                  value="yes"
                  checked={filters.hasRemoved === 'yes'}
                  onChange={(e) => onFilterChange('hasRemoved', e.target.value)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Has Admin Removed</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasRemoved"
                  value="no"
                  checked={filters.hasRemoved === 'no'}
                  onChange={(e) => onFilterChange('hasRemoved', e.target.value)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">No Admin Removed</span>
              </label>
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange('sortBy', e.target.value)}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="balance-high">Balance (Highest First)</option>
              <option value="balance-low">Balance (Lowest First)</option>
              <option value="username-asc">Username (A-Z)</option>
              <option value="username-desc">Username (Z-A)</option>
              <option value="added-high">Admin Added (Highest)</option>
              <option value="removed-high">Admin Removed (Highest)</option>
            </select>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-4">
          <div className="flex gap-3">
            <button
              onClick={onClearFilters}
              className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Clear Filters
            </button>
            <button
              onClick={onClose}
              className="flex-1 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
        </div>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
}
