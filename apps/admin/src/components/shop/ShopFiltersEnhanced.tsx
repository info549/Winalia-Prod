'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, X, Calendar, DollarSign, Package, TrendingUp } from 'lucide-react';
import {
  shopCategoryOptions,
  shopStatusOptions,
  shopRarityOptions,
  FILTER_ALL,
} from '@/config/features';
import type { FilterOption } from '@/config/features';

interface ShopFiltersEnhancedProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  rarityFilter: string;
  onRarityChange: (value: string) => void;
  collectionFilter: string;
  onCollectionChange: (value: string) => void;
  collections: string[];
  // Extended filters
  priceRange?: { min: number; max: number };
  onPriceRangeChange?: (range: { min: number; max: number }) => void;
  stockFilter?: 'all' | 'in_stock' | 'low_stock' | 'out_of_stock';
  onStockFilterChange?: (value: 'all' | 'in_stock' | 'low_stock' | 'out_of_stock') => void;
  salesFilter?: 'all' | 'best_sellers' | 'low_sales' | 'no_sales';
  onSalesFilterChange?: (value: 'all' | 'best_sellers' | 'low_sales' | 'no_sales') => void;
  dateRange?: { start: string; end: string };
  onDateRangeChange?: (range: { start: string; end: string }) => void;
}

function FilterSelect({
  value,
  onChange,
  options,
  label,
  icon: Icon,
}: {
  value: string;
  onChange: (v: string) => void;
  options: FilterOption[];
  label: string;
  icon?: React.ElementType;
}) {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted pointer-events-none" />
      )}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label={label}
        className={`w-full rounded-lg border border-border-color bg-surface ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-colors`}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

export function ShopFiltersEnhanced({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  rarityFilter,
  onRarityChange,
  collectionFilter,
  onCollectionChange,
  collections,
  priceRange,
  onPriceRangeChange,
  stockFilter = 'all',
  onStockFilterChange,
  salesFilter = 'all',
  onSalesFilterChange,
  dateRange,
  onDateRangeChange,
}: ShopFiltersEnhancedProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [localPriceMin, setLocalPriceMin] = useState(priceRange?.min ?? 0);
  const [localPriceMax, setLocalPriceMax] = useState(priceRange?.max ?? 10000);

  const collectionOptions: FilterOption[] = [
    { value: FILTER_ALL, label: 'All Collections' },
    ...collections.map(c => ({ value: c, label: c })),
  ];

  const stockOptions: FilterOption[] = [
    { value: 'all', label: 'All Stock Levels' },
    { value: 'in_stock', label: 'In Stock' },
    { value: 'low_stock', label: 'Low Stock (<10)' },
    { value: 'out_of_stock', label: 'Out of Stock' },
  ];

  const salesOptions: FilterOption[] = [
    { value: 'all', label: 'All Sales Levels' },
    { value: 'best_sellers', label: 'Best Sellers (>100)' },
    { value: 'low_sales', label: 'Low Sales (<10)' },
    { value: 'no_sales', label: 'No Sales' },
  ];

  const hasActiveFilters = 
    categoryFilter !== FILTER_ALL ||
    statusFilter !== FILTER_ALL ||
    rarityFilter !== FILTER_ALL ||
    collectionFilter !== FILTER_ALL ||
    stockFilter !== 'all' ||
    salesFilter !== 'all' ||
    searchQuery.length > 0;

  const clearAllFilters = () => {
    onSearchChange('');
    onCategoryChange(FILTER_ALL);
    onStatusChange(FILTER_ALL);
    onRarityChange(FILTER_ALL);
    onCollectionChange(FILTER_ALL);
    onStockFilterChange?.('all');
    onSalesFilterChange?.('all');
    onPriceRangeChange?.({ min: 0, max: 10000 });
    setLocalPriceMin(0);
    setLocalPriceMax(10000);
    onDateRangeChange?.({ start: '', end: '' });
  };

  const handlePriceChange = () => {
    onPriceRangeChange?.({ min: localPriceMin, max: localPriceMax });
  };

  return (
    <div className="space-y-3">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search products by name, description, or tags..."
          aria-label="Search products"
          className="w-full rounded-lg border border-border-color bg-surface pl-10 pr-10 py-2.5 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-color-muted hover:text-text-color transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Basic Filters Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <FilterSelect value={categoryFilter} onChange={onCategoryChange} options={shopCategoryOptions} label="Filter by category" />
        <FilterSelect value={statusFilter} onChange={onStatusChange} options={shopStatusOptions} label="Filter by status" />
        <FilterSelect value={rarityFilter} onChange={onRarityChange} options={shopRarityOptions} label="Filter by rarity" />
        <FilterSelect value={collectionFilter} onChange={onCollectionChange} options={collectionOptions} label="Filter by collection" />
      </div>

      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
        </button>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {/* Advanced Filters Panel */}
      {showAdvanced && (
        <div className="rounded-xl border border-border-color bg-surface-alt p-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <h4 className="text-sm font-semibold text-text-color flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-brand-500" />
            Advanced Filters
          </h4>

          {/* Price Range Slider */}
          {onPriceRangeChange && (
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-text-color-secondary">
                <DollarSign className="w-4 h-4 text-brand-500" />
                Price Range (W-Coins)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={localPriceMin}
                  onChange={e => setLocalPriceMin(Number(e.target.value))}
                  onBlur={handlePriceChange}
                  min={0}
                  className="w-24 rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                  placeholder="Min"
                />
                <div className="flex-1 h-px bg-border-color" />
                <input
                  type="number"
                  value={localPriceMax}
                  onChange={e => setLocalPriceMax(Number(e.target.value))}
                  onBlur={handlePriceChange}
                  min={localPriceMin}
                  className="w-24 rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                  placeholder="Max"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={100}
                  value={localPriceMin}
                  onChange={e => {
                    const val = Number(e.target.value);
                    if (val < localPriceMax) {
                      setLocalPriceMin(val);
                      onPriceRangeChange({ min: val, max: localPriceMax });
                    }
                  }}
                  className="flex-1 h-2 bg-surface-hover rounded-lg appearance-none cursor-pointer accent-brand-600"
                />
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={100}
                  value={localPriceMax}
                  onChange={e => {
                    const val = Number(e.target.value);
                    if (val > localPriceMin) {
                      setLocalPriceMax(val);
                      onPriceRangeChange({ min: localPriceMin, max: val });
                    }
                  }}
                  className="flex-1 h-2 bg-surface-hover rounded-lg appearance-none cursor-pointer accent-brand-600"
                />
              </div>
              <p className="text-xs text-text-color-muted">
                Showing products between {localPriceMin.toLocaleString()} and {localPriceMax.toLocaleString()} W-Coins
              </p>
            </div>
          )}

          {/* Stock & Sales Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {onStockFilterChange && (
              <div className="relative">
                <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted pointer-events-none" />
                <select
                  value={stockFilter}
                  onChange={e => onStockFilterChange(e.target.value as 'all' | 'in_stock' | 'low_stock' | 'out_of_stock')}
                  aria-label="Filter by stock level"
                  className="w-full rounded-lg border border-border-color bg-surface pl-9 pr-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-colors"
                >
                  {stockOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            )}
            {onSalesFilterChange && (
              <div className="relative">
                <TrendingUp className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted pointer-events-none" />
                <select
                  value={salesFilter}
                  onChange={e => onSalesFilterChange(e.target.value as 'all' | 'best_sellers' | 'low_sales' | 'no_sales')}
                  aria-label="Filter by sales performance"
                  className="w-full rounded-lg border border-border-color bg-surface pl-9 pr-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-colors"
                >
                  {salesOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Date Range Filter */}
          {onDateRangeChange && (
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-text-color-secondary">
                <Calendar className="w-4 h-4 text-brand-500" />
                Created Date Range
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-text-color-muted mb-1 block">From</label>
                  <input
                    type="date"
                    value={dateRange?.start ?? ''}
                    onChange={e => onDateRangeChange({ start: e.target.value, end: dateRange?.end ?? '' })}
                    className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-text-color-muted mb-1 block">To</label>
                  <input
                    type="date"
                    value={dateRange?.end ?? ''}
                    onChange={e => onDateRangeChange({ start: dateRange?.start ?? '', end: e.target.value })}
                    className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-medium text-text-color-muted">Active filters:</span>
          {searchQuery && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300 text-xs font-medium">
              Search: "{searchQuery}"
              <button onClick={() => onSearchChange('')} className="hover:text-brand-900 dark:hover:text-brand-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {categoryFilter !== FILTER_ALL && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 text-xs font-medium">
              Category: {shopCategoryOptions.find(o => o.value === categoryFilter)?.label}
              <button onClick={() => onCategoryChange(FILTER_ALL)} className="hover:text-purple-900 dark:hover:text-purple-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {statusFilter !== FILTER_ALL && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-xs font-medium">
              Status: {shopStatusOptions.find(o => o.value === statusFilter)?.label}
              <button onClick={() => onStatusChange(FILTER_ALL)} className="hover:text-blue-900 dark:hover:text-blue-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {rarityFilter !== FILTER_ALL && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 text-xs font-medium">
              Rarity: {shopRarityOptions.find(o => o.value === rarityFilter)?.label}
              <button onClick={() => onRarityChange(FILTER_ALL)} className="hover:text-orange-900 dark:hover:text-orange-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {collectionFilter !== FILTER_ALL && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 text-xs font-medium">
              Collection: {collectionFilter}
              <button onClick={() => onCollectionChange(FILTER_ALL)} className="hover:text-green-900 dark:hover:text-green-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {stockFilter !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 text-xs font-medium">
              Stock: {stockOptions.find(o => o.value === stockFilter)?.label}
              <button onClick={() => onStockFilterChange?.('all')} className="hover:text-yellow-900 dark:hover:text-yellow-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {salesFilter !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 text-xs font-medium">
              Sales: {salesOptions.find(o => o.value === salesFilter)?.label}
              <button onClick={() => onSalesFilterChange?.('all')} className="hover:text-pink-900 dark:hover:text-pink-100">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
