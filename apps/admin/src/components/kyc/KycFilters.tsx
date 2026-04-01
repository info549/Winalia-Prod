import React from 'react';
import { Search } from 'lucide-react';
import { kycStatusOptions } from '@/config/features';

const levelOptions = [
  { value: 'all', label: 'All Levels' },
  { value: '1', label: 'Level 1 (Email)' },
  { value: '2', label: 'Level 2 (ID)' },
  { value: '3', label: 'Level 3 (Address)' },
];

interface KycFiltersProps {
  searchQuery: string;
  statusFilter: string;
  levelFilter?: string;
  onSearchChange: (query: string) => void;
  onStatusChange: (status: string) => void;
  onLevelChange?: (level: string) => void;
}

export function KycFilters({
  searchQuery,
  statusFilter,
  levelFilter = 'all',
  onSearchChange,
  onStatusChange,
  onLevelChange,
}: KycFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder="Search KYC submissions..."
          className="h-10 w-full rounded-lg border border-gray-200 bg-transparent pl-10 pr-4 text-sm dark:border-gray-800 dark:text-white sm:w-64"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex gap-2">
        {onLevelChange && (
          <select
            className="h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
            value={levelFilter}
            onChange={(e) => onLevelChange(e.target.value)}
          >
            {levelOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        )}
        <select
          className="h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          {kycStatusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
