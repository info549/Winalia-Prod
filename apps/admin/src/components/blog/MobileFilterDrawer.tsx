"use client";

import React from "react";
import { DrawerShell } from "@/components/common/DrawerShell";
import { Calendar, ArrowUpDown, RotateCcw } from "lucide-react";
import { FILTER_ALL } from "@/config/features";

interface FilterOption { value: string; label: string; }

interface BlogFilters {
  searchQuery: string; statusFilter: string; categoryFilter: string;
  authorFilter: string; dateFrom: string; dateTo: string; sortBy: string;
}

interface Props {
  isOpen: boolean; onClose: () => void;
  filters: BlogFilters;
  updateFilter: <K extends keyof BlogFilters>(key: K, value: BlogFilters[K]) => void;
  resetFilters: () => void;
  statusOptions: FilterOption[]; categoryOptions: FilterOption[];
  authorOptions: FilterOption[]; sortOptions: FilterOption[];
}

function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const sel = "w-full h-11 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white";
const dateInput = "flex-1 h-11 px-2 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white";

export default function MobileFilterDrawer({ isOpen, onClose, filters, updateFilter, resetFilters, statusOptions, categoryOptions, authorOptions, sortOptions }: Props) {
  const hasActive = filters.statusFilter !== FILTER_ALL || filters.categoryFilter !== FILTER_ALL || filters.authorFilter !== FILTER_ALL || filters.dateFrom !== "" || filters.dateTo !== "" || filters.sortBy !== "newest";

  return (
    <DrawerShell isOpen={isOpen} onClose={onClose} title="Filters" footer={
      <div className="flex gap-2 w-full">
        <button onClick={() => { resetFilters(); onClose(); }} disabled={!hasActive} className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors"><RotateCcw className="w-3.5 h-3.5" />Reset</button>
        <button onClick={onClose} className="flex-1 h-11 inline-flex items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white hover:bg-brand-600 transition-colors">Apply</button>
      </div>
    }>
      <div className="space-y-5">
        <FilterSection label="Status">
          <select value={filters.statusFilter} onChange={(e) => updateFilter("statusFilter", e.target.value)} className={sel}>
            {statusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </FilterSection>
        <FilterSection label="Category">
          <select value={filters.categoryFilter} onChange={(e) => updateFilter("categoryFilter", e.target.value)} className={sel}>
            {categoryOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </FilterSection>
        <FilterSection label="Author">
          <select value={filters.authorFilter} onChange={(e) => updateFilter("authorFilter", e.target.value)} className={sel}>
            <option value={FILTER_ALL}>All Authors</option>
            {authorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </FilterSection>
        <FilterSection label="Date Range">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              <input type="date" value={filters.dateFrom} onChange={(e) => updateFilter("dateFrom", e.target.value)} className={`${dateInput} pl-8`} title="From" />
            </div>
            <span className="text-xs text-gray-400">to</span>
            <input type="date" value={filters.dateTo} onChange={(e) => updateFilter("dateTo", e.target.value)} className={dateInput} title="To" />
          </div>
        </FilterSection>
        <FilterSection label="Sort By">
          <div className="relative">
            <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
            <select value={filters.sortBy} onChange={(e) => updateFilter("sortBy", e.target.value)} className={`${sel} pl-9`}>
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </FilterSection>
      </div>
    </DrawerShell>
  );
}
