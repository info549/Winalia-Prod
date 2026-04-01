'use client';

import { Search } from 'lucide-react';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChange, placeholder = 'Search players...' }: SearchBarProps) {
  return (
    <div className="relative w-full sm:w-64">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-white/50" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/30 transition-colors duration-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/50 dark:focus:ring-winalia-violet/50"
      />
    </div>
  );
}
