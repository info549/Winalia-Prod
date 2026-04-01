'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { GAME_MODES, RANK_TIERS, REGIONS, TIME_PERIODS } from '@/data/mocks/leaderboardMocks';

type FiltersState = {
  gameMode: string;
  rankTier: string;
  timePeriod: string;
  region: string;
};

type LeaderboardFiltersProps = {
  filters: FiltersState;
  onChange: (filters: FiltersState) => void;
  onClear: () => void;
};

export default function LeaderboardFilters({ filters, onChange, onClear }: LeaderboardFiltersProps) {
  const activeFilterCount = Object.values(filters).filter((v) => v && v !== 'Weekly').length;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterDropdown
        label="Game Mode"
        options={['All', ...GAME_MODES]}
        value={filters.gameMode || 'All'}
        onChange={(value) => onChange({ ...filters, gameMode: value === 'All' ? '' : value })}
      />
      <FilterDropdown
        label="Rank Tier"
        options={['All', ...RANK_TIERS]}
        value={filters.rankTier || 'All'}
        onChange={(value) => onChange({ ...filters, rankTier: value === 'All' ? '' : value })}
      />
      <FilterDropdown
        label="Time Period"
        options={[...TIME_PERIODS]}
        value={filters.timePeriod || 'Weekly'}
        onChange={(value) => onChange({ ...filters, timePeriod: value })}
      />
      <FilterDropdown
        label="Region"
        options={[...REGIONS]}
        value={filters.region || 'Global'}
        onChange={(value) => onChange({ ...filters, region: value === 'Global' ? '' : value })}
      />

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-white/70 transition hover:bg-white/10"
        >
          <X className="h-3 w-3" />
          Clear ({activeFilterCount})
        </button>
      )}
    </div>
  );
}

function FilterDropdown({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[] | string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/10"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="text-white/60">{label}:</span>
        <span>{value}</span>
        <ChevronDown className={`h-3 w-3 text-white/40 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 top-full z-20 mt-1 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#0c1022] py-1 shadow-lg"
              role="listbox"
            >
              {options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-xs transition hover:bg-white/5 ${
                    value === option ? 'bg-white/10 text-white' : 'text-white/70'
                  }`}
                  role="option"
                  aria-selected={value === option}
                >
                  {option}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
