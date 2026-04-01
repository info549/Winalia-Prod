import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Filter } from 'lucide-react';

interface AffiliateFilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    tier: string;
    status: string;
    minClicks: string;
    minSignups: string;
    minRevenue: string;
    minCommissionRate: string;
    maxCommissionRate: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export function AffiliateFilterPanel({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onClearFilters,
}: AffiliateFilterPanelProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const hasActiveFilters = 
    filters.tier !== 'all' ||
    filters.status !== 'all' ||
    filters.minClicks !== '' ||
    filters.minSignups !== '' ||
    filters.minRevenue !== '' ||
    filters.minCommissionRate !== '' ||
    filters.maxCommissionRate !== '';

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
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-6 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-brand-500" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Advanced Filters</h2>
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

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Tier Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Affiliate Tier
            </label>
            <select
              value={filters.tier}
              onChange={(e) => onFilterChange('tier', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
            >
              <option value="all">All Tiers</option>
              <option value="small_creator">Small Creator</option>
              <option value="big_creator">Big Creator</option>
              <option value="esport_team">Esport Team</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          {/* Performance Metrics */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Performance Metrics</h3>
            
            <div className="space-y-4">
              {/* Minimum Clicks */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Minimum Clicks
                </label>
                <input
                  type="number"
                  value={filters.minClicks}
                  onChange={(e) => onFilterChange('minClicks', e.target.value)}
                  placeholder="e.g., 1000"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Minimum Signups */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Minimum Signups
                </label>
                <input
                  type="number"
                  value={filters.minSignups}
                  onChange={(e) => onFilterChange('minSignups', e.target.value)}
                  placeholder="e.g., 50"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Minimum Revenue */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Minimum Revenue ($)
                </label>
                <input
                  type="number"
                  value={filters.minRevenue}
                  onChange={(e) => onFilterChange('minRevenue', e.target.value)}
                  placeholder="e.g., 5000"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Commission Rate Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Commission Rate Range (%)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={filters.minCommissionRate}
                    onChange={(e) => onFilterChange('minCommissionRate', e.target.value)}
                    placeholder="Min %"
                    min="0"
                    max="100"
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                  />
                  <input
                    type="number"
                    value={filters.maxCommissionRate}
                    onChange={(e) => onFilterChange('maxCommissionRate', e.target.value)}
                    placeholder="Max %"
                    min="0"
                    max="100"
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Active Filters</h3>
                <button
                  onClick={onClearFilters}
                  className="text-sm text-brand-500 hover:text-brand-600 font-medium"
                >
                  Clear All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.tier !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Tier: {filters.tier.replace('_', ' ')}
                    <button onClick={() => onFilterChange('tier', 'all')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.status !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Status: {filters.status}
                    <button onClick={() => onFilterChange('status', 'all')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.minClicks !== '' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Min Clicks: {filters.minClicks}
                    <button onClick={() => onFilterChange('minClicks', '')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.minSignups !== '' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Min Signups: {filters.minSignups}
                    <button onClick={() => onFilterChange('minSignups', '')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.minRevenue !== '' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Min Revenue: ${filters.minRevenue}
                    <button onClick={() => onFilterChange('minRevenue', '')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.minCommissionRate !== '' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Min Rate: {filters.minCommissionRate}%
                    <button onClick={() => onFilterChange('minCommissionRate', '')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.maxCommissionRate !== '' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400 text-xs font-medium">
                    Max Rate: {filters.maxCommissionRate}%
                    <button onClick={() => onFilterChange('maxCommissionRate', '')} className="hover:text-brand-900 dark:hover:text-brand-300">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-6">
          <div className="flex gap-3">
            <button
              onClick={onClearFilters}
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Clear Filters
            </button>
            <button
              onClick={onClose}
              className="flex-1 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
            >
              Apply Filters
            </button>
          </div>
        </div>
        </div>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
}
