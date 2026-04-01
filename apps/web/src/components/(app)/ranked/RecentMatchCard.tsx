'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type RecentMatchCardProps = {
  match: {
    id: number;
    type: string;
    opponent: string;
    result: 'win' | 'loss';
    reward: number;
    date: string;
  };
  index: number;
  isLatest?: boolean;
};

export default function RecentMatchCard({ match, index, isLatest }: RecentMatchCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(index * 2)}
      whileHover={{ y: -2, x: 3, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={`flex items-center justify-between gap-2 overflow-hidden rounded-xl border px-3 py-2.5 sm:rounded-2xl sm:px-4 sm:py-3 shadow-md sm:shadow-lg cursor-pointer ${
        match.result === 'win'
          ? 'border-emerald-200 bg-gradient-to-r from-emerald-50 via-emerald-50/70 to-transparent dark:border-emerald-400/30 dark:from-emerald-500/15 dark:via-emerald-400/5'
          : 'border-rose-200 bg-gradient-to-r from-rose-50 via-rose-50/70 to-transparent dark:border-rose-400/30 dark:from-rose-500/15 dark:via-rose-400/5'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <motion.div
          whileHover={{ scale: 1.05, rotate: 4 }}
          whileTap={{ scale: 0.95 }}
          className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-2 ring-inset sm:h-10 sm:w-10 ${
            match.result === 'win'
              ? 'bg-emerald-100 text-emerald-600 ring-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-300 dark:ring-emerald-400/40'
              : 'bg-rose-100 text-rose-600 ring-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:ring-rose-400/40'
          }`}
        >
          <span className="text-sm font-bold">{match.result === 'win' ? 'W' : 'L'}</span>
          {match.result === 'win' && (
            <motion.span
              className="absolute inset-0 rounded-full border border-emerald-300/70 dark:border-emerald-300/40"
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 + 0.4 }}
            />
          )}
        </motion.div>
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">vs {match.opponent}</p>
            {isLatest && (
              <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-600 dark:bg-amber-500/20 dark:text-amber-200">
                Latest
              </span>
            )}
          </div>
          <p className="truncate text-xs text-slate-500 dark:text-white/60">{match.type}</p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end text-right">
        <motion.p
          animate={match.result === 'win' ? { y: [0, -2, 0] } : undefined}
          transition={{ duration: 0.8, delay: index * 0.2, repeat: match.result === 'win' ? 1 : 0, repeatType: 'reverse' }}
          className={`text-sm font-semibold ${
            match.result === 'win' ? 'text-emerald-600 dark:text-emerald-300' : 'text-slate-500 dark:text-white/40'
          }`}
        >
          {match.result === 'win' ? `+${match.reward} Elo` : `${match.reward} Elo`}
        </motion.p>
        <p className="text-xs text-slate-400 dark:text-white/40">{match.date}</p>
      </div>
    </motion.div>
  );
}
