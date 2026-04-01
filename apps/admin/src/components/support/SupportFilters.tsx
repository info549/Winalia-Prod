import React from 'react';
import { Search } from 'lucide-react';
import { supportStatusOptions } from '@/config/features';

interface SupportFiltersProps {
  searchQuery: string;
  statusFilter: string;
  onSearchChange: (query: string) => void;
  onStatusChange: (status: string) => void;
}

export function SupportFilters({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: SupportFiltersProps) {
  return (
    <div className="flex gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder="Search tickets..."
          className="h-10 w-full rounded-lg border border-gray-200 bg-transparent pl-10 pr-4 text-sm dark:border-gray-800 dark:text-white"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <select
        className="h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        {supportStatusOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
