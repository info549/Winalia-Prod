import React from 'react';
import { X, Filter } from 'lucide-react';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    premiumTier: string;
    region: string;
    platform: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export function FilterPanel({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onClearFilters,
}: FilterPanelProps) {
  if (!isOpen) return null;

  const activeFilterCount = Object.values(filters).filter(v => v !== 'all' && v !== '').length;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Advanced Filters</h3>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-500 text-white text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={onClearFilters}
              className="text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300"
            >
              Clear All
            </button>
          )}
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close filters"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Premium Tier Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Premium Tier
          </label>
          <select
            value={filters.premiumTier}
            onChange={(e) => onFilterChange('premiumTier', e.target.value)}
            className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
          >
            <option value="all">All Tiers</option>
            <option value="none">None</option>
            <option value="plus">Plus</option>
            <option value="premium">Premium</option>
          </select>
        </div>

        {/* Region Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Region
          </label>
          <select
            value={filters.region}
            onChange={(e) => onFilterChange('region', e.target.value)}
            className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
          >
            <option value="all">All Regions</option>
            <option value="EU-West">EU-West</option>
            <option value="EU-Central">EU-Central</option>
            <option value="EU-South">EU-South</option>
            <option value="EU-North">EU-North</option>
            <option value="NA-East">NA-East</option>
            <option value="NA-West">NA-West</option>
            <option value="ASIA">Asia</option>
            <option value="OCE">Oceania</option>
          </select>
        </div>

        {/* Platform Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Platform
          </label>
          <select
            value={filters.platform}
            onChange={(e) => onFilterChange('platform', e.target.value)}
            className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
          >
            <option value="all">All Platforms</option>
            <option value="PC">PC</option>
            <option value="PlayStation">PlayStation</option>
            <option value="Xbox">Xbox</option>
            <option value="Nintendo Switch">Nintendo Switch</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {filters.premiumTier !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-400 text-xs font-medium">
                Premium: {filters.premiumTier}
                <button
                  onClick={() => onFilterChange('premiumTier', 'all')}
                  className="hover:bg-brand-200 dark:hover:bg-brand-500/30 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.region !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 text-xs font-medium">
                Region: {filters.region}
                <button
                  onClick={() => onFilterChange('region', 'all')}
                  className="hover:bg-purple-200 dark:hover:bg-purple-500/30 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.platform !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 text-xs font-medium">
                Platform: {filters.platform}
                <button
                  onClick={() => onFilterChange('platform', 'all')}
                  className="hover:bg-green-200 dark:hover:bg-green-500/30 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
