"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Search, X, SlidersHorizontal, ArrowUpDown, Calendar,
} from "lucide-react";
import { FILTER_ALL } from "@/config/features";
import type { BlogSortOption } from "@/hooks/data/useBlogArticlesData";

interface FilterOption {
  value: string;
  label: string;
}

interface BlogFilters {
  searchQuery: string;
  statusFilter: string;
  categoryFilter: string;
  authorFilter: string;
  dateFrom: string;
  dateTo: string;
  sortBy: string;
}

interface BlogFilterBarProps {
  filters: BlogFilters;
  updateFilter: <K extends keyof BlogFilters>(key: K, value: BlogFilters[K]) => void;
  resetFilters: () => void;
  statusOptions: FilterOption[];
  categoryOptions: FilterOption[];
  authorOptions: FilterOption[];
  sortOptions: FilterOption[];
  resultCount: number;
  onOpenMobileDrawer: () => void;
}

function useDebounce(value: string, delay: number): string {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function BlogFilterBar({
  filters,
  updateFilter,
  resetFilters,
  statusOptions,
  categoryOptions,
  authorOptions,
  sortOptions,
  resultCount,
  onOpenMobileDrawer,
}: BlogFilterBarProps) {
  const [localSearch, setLocalSearch] = useState(filters.searchQuery);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    if (debouncedSearch !== filters.searchQuery) {
      updateFilter("searchQuery", debouncedSearch);
    }
  }, [debouncedSearch, filters.searchQuery, updateFilter]);

  // Sync external changes back to local
  useEffect(() => {
    setLocalSearch(filters.searchQuery);
  }, [filters.searchQuery]);

  // Active filter chips
  const chips = getActiveChips(filters, statusOptions, categoryOptions, authorOptions);
  const hasActiveFilters = chips.length > 0 || filters.dateFrom || filters.dateTo;

  const clearChip = useCallback((key: keyof BlogFilters) => {
    if (key === "searchQuery") {
      setLocalSearch("");
      updateFilter("searchQuery", "");
    } else if (key === "dateFrom" || key === "dateTo") {
      updateFilter("dateFrom", "");
      updateFilter("dateTo", "");
    } else {
      updateFilter(key, FILTER_ALL);
    }
  }, [updateFilter]);

  const handleReset = useCallback(() => {
    setLocalSearch("");
    resetFilters();
  }, [resetFilters]);

  return (
    <div className="space-y-3 mb-6">
      {/* Main row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search title, content, author, tags..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full h-10 pl-10 pr-9 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white transition-colors"
          />
          {localSearch && (
            <button
              onClick={() => { setLocalSearch(""); updateFilter("searchQuery", ""); }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Desktop filters */}
        <div className="hidden sm:flex items-center gap-2">
          <select
            value={filters.statusFilter}
            onChange={(e) => updateFilter("statusFilter", e.target.value)}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
          >
            {statusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <select
            value={filters.categoryFilter}
            onChange={(e) => updateFilter("categoryFilter", e.target.value)}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
          >
            {categoryOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <select
            value={filters.authorFilter}
            onChange={(e) => updateFilter("authorFilter", e.target.value)}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
          >
            <option value={FILTER_ALL}>All Authors</option>
            {authorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          {/* Date range */}
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => updateFilter("dateFrom", e.target.value)}
                className="h-10 pl-8 pr-2 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                title="From date"
              />
            </div>
            <span className="text-xs text-gray-400">–</span>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => updateFilter("dateTo", e.target.value)}
              className="h-10 px-2 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
              title="To date"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter("sortBy", e.target.value)}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
            >
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Mobile filter button */}
        <button
          onClick={onOpenMobileDrawer}
          className="sm:hidden h-10 inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center">
              {chips.length + (filters.dateFrom || filters.dateTo ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {/* Filter chips row */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-500 dark:text-gray-400">{resultCount} result{resultCount !== 1 ? "s" : ""}</span>
          <span className="text-gray-300 dark:text-gray-600">|</span>

          {chips.map((chip) => (
            <button
              key={chip.key}
              onClick={() => clearChip(chip.key)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors"
            >
              {chip.label}
              <X className="w-3 h-3" />
            </button>
          ))}

          {(filters.dateFrom || filters.dateTo) && (
            <button
              onClick={() => { updateFilter("dateFrom", ""); updateFilter("dateTo", ""); }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors"
            >
              <Calendar className="w-3 h-3" />
              {filters.dateFrom || "..."} – {filters.dateTo || "..."}
              <X className="w-3 h-3" />
            </button>
          )}

          <button
            onClick={handleReset}
            className="text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 underline underline-offset-2"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

interface Chip {
  key: keyof BlogFilters;
  label: string;
}

function getActiveChips(
  filters: BlogFilters,
  statusOptions: FilterOption[],
  categoryOptions: FilterOption[],
  authorOptions: FilterOption[],
): Chip[] {
  const chips: Chip[] = [];

  if (filters.searchQuery) {
    chips.push({ key: "searchQuery", label: `"${filters.searchQuery}"` });
  }
  if (filters.statusFilter !== FILTER_ALL) {
    const opt = statusOptions.find((o) => o.value === filters.statusFilter);
    chips.push({ key: "statusFilter", label: opt?.label ?? filters.statusFilter });
  }
  if (filters.categoryFilter !== FILTER_ALL) {
    const opt = categoryOptions.find((o) => o.value === filters.categoryFilter);
    chips.push({ key: "categoryFilter", label: opt?.label ?? filters.categoryFilter });
  }
  if (filters.authorFilter !== FILTER_ALL) {
    const opt = authorOptions.find((o) => o.value === filters.authorFilter);
    chips.push({ key: "authorFilter", label: opt?.label ?? filters.authorFilter });
  }

  return chips;
}
