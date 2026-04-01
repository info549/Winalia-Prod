import React from 'react';
import { Search } from 'lucide-react';
import { transactionStatusOptions } from '@/config/features';

interface TransactionFiltersProps {
  searchQuery: string;
  statusFilter: string;
  onSearchChange: (query: string) => void;
  onStatusChange: (status: string) => void;
  searchPlaceholder?: string;
}

export function TransactionFilters({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusChange,
  searchPlaceholder = 'Search transactions...',
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          className="h-10 w-full rounded-lg border border-gray-200 bg-transparent pl-10 pr-4 text-sm dark:border-gray-800 dark:text-white sm:w-64"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <select
        className="h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        {transactionStatusOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
