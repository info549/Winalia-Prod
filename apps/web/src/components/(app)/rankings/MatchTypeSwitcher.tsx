'use client';

import { motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import type { MatchType } from '@/lib/(app)/rankings/types';

type MatchTypeSwitcherProps = {
  matchType: MatchType;
  onMatchTypeChange: (type: MatchType) => void;
};

export default function MatchTypeSwitcher({ matchType, onMatchTypeChange }: MatchTypeSwitcherProps) {
  return (
    <div className="border-b border-gray-200 bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 dark:border-white/10 dark:bg-white/5">
      <div className="relative flex gap-2 rounded-full bg-gray-100 p-1 text-sm font-semibold dark:bg-white/10">
        <motion.div
          className="absolute inset-y-1 rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose shadow-lg"
          initial={false}
          animate={{
            left: matchType === 'cash' ? '0.25rem' : '50%',
            right: matchType === 'cash' ? '50%' : '0.25rem',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
        <motion.button
          type="button"
          onClick={() => onMatchTypeChange('cash')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm transition-colors duration-200 ${
            matchType === 'cash'
              ? 'text-white'
              : 'text-gray-700 hover:text-gray-900 dark:text-white/70 dark:hover:text-white'
          }`}
        >
          <Award className="h-4 w-4" />
          WinaMatch
        </motion.button>
        <motion.button
          type="button"
          onClick={() => onMatchTypeChange('ranked')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm transition-colors duration-200 ${
            matchType === 'ranked'
              ? 'text-white'
              : 'text-gray-700 hover:text-gray-900 dark:text-white/70 dark:hover:text-white'
          }`}
        >
          <Trophy className="h-4 w-4" />
          Ranked
        </motion.button>
      </div>
    </div>
  );
}