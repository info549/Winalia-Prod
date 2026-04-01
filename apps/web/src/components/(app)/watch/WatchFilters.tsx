'use client';

import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type WatchFiltersProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  gameModeFilter: string;
  onGameModeChange: (value: string) => void;
  rankFilter: string;
  onRankChange: (value: string) => void;
  gameModeOptions: readonly string[];
  rankOptions: readonly string[];
};

export default function WatchFilters({
  searchQuery,
  onSearchChange,
  gameModeFilter,
  onGameModeChange,
  rankFilter,
  onRankChange,
  gameModeOptions,
  rankOptions,
}: WatchFiltersProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(4)}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/40" aria-hidden />
          <input
            type="search"
            placeholder="Search streams by title or streamer..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none transition focus:border-winalia-violet focus:ring-1 focus:ring-winalia-violet dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/40 dark:focus:ring-0"
            aria-label="Search streams"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={gameModeFilter}
            onChange={(e) => onGameModeChange(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition hover:bg-gray-50 focus:border-winalia-violet focus:ring-1 focus:ring-winalia-violet dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus:ring-0"
            aria-label="Filter by game mode"
          >
            {gameModeOptions.map((mode) => (
              <option key={mode} value={mode} className="bg-white text-gray-900 dark:bg-[#0c1022] dark:text-white">
                {mode}
              </option>
            ))}
          </select>

          <select
            value={rankFilter}
            onChange={(e) => onRankChange(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition hover:bg-gray-50 focus:border-winalia-violet focus:ring-1 focus:ring-winalia-violet dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus:ring-0"
            aria-label="Filter by rank"
          >
            {rankOptions.map((rank) => (
              <option key={rank} value={rank} className="bg-white text-gray-900 dark:bg-[#0c1022] dark:text-white">
                {rank}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
}
