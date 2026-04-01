import React from 'react';
import { Calendar } from 'lucide-react';

interface MonthOption {
  value: string;
  label: string;
}

interface ProfitFiltersProps {
  selectedMonth: string;
  monthOptions: MonthOption[];
  onMonthChange: (month: string) => void;
}

export function ProfitFilters({ selectedMonth, monthOptions, onMonthChange }: ProfitFiltersProps) {
  return (
    <div className="flex items-center gap-2">
      <Calendar className="w-4 h-4 text-gray-400 dark:text-gray-500" />
      <select
        className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
        value={selectedMonth}
        onChange={(e) => onMonthChange(e.target.value)}
      >
        <option value="all">All Time</option>
        {monthOptions.map((month) => (
          <option key={month.value} value={month.value}>
            {month.label}
          </option>
        ))}
      </select>
    </div>
  );
}
