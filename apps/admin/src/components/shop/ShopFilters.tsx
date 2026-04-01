'use client';

import React from 'react';
import {
  shopCategoryOptions,
  shopStatusOptions,
  shopRarityOptions,
  FILTER_ALL,
} from '@/config/features';
import type { FilterOption } from '@/config/features';

interface ShopFiltersProps {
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
}

function FilterSelect({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  options: FilterOption[];
  label: string;
}) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      aria-label={label}
      className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
    >
      {options.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

export function ShopFilters({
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
}: ShopFiltersProps) {
  const collectionOptions: FilterOption[] = [
    { value: FILTER_ALL, label: 'All Collections' },
    ...collections.map(c => ({ value: c, label: c })),
  ];

  return (
    <div className="space-y-3">
      {/* Search */}
      <input
        type="text"
        value={searchQuery}
        onChange={e => onSearchChange(e.target.value)}
        placeholder="Search products…"
        aria-label="Search products"
        className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
      />
      {/* Filter row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <FilterSelect value={categoryFilter} onChange={onCategoryChange} options={shopCategoryOptions} label="Filter by category" />
        <FilterSelect value={statusFilter} onChange={onStatusChange} options={shopStatusOptions} label="Filter by status" />
        <FilterSelect value={rarityFilter} onChange={onRarityChange} options={shopRarityOptions} label="Filter by rarity" />
        <FilterSelect value={collectionFilter} onChange={onCollectionChange} options={collectionOptions} label="Filter by collection" />
      </div>
    </div>
  );
}
