'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import WCoinIcon from '@/components/shared/WCoinIcon';
import type { MatchRecord } from '@/types/matches';

interface MatchCardProps {
  match: MatchRecord;
}

const formatMatchDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export function MatchCard({ match }: MatchCardProps) {
  const variants = useAccessibleVariants();
  return (
    <motion.div
      variants={variants.cardEntrance}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`overflow-hidden rounded-2xl border p-3 shadow-lg transition-all duration-300 hover:shadow-xl sm:p-4 ${
        match.result === 'Win'
          ? 'border-green-500/25 bg-green-500/5'
          : match.result === 'Loss'
          ? 'border-red-500/25 bg-red-500/5'
          : 'border-yellow-500/25 bg-yellow-500/5'
      }`}
    >
      {/* Top row: badge + info left, date right */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ring-2 ring-white/10 ${
              match.result === 'Win'
                ? 'bg-green-500/20 text-green-300'
                : match.result === 'Loss'
                ? 'bg-red-500/20 text-red-200'
                : 'bg-yellow-500/20 text-yellow-200'
            }`}
          >
            {match.result === 'Win' ? 'W' : match.result === 'Loss' ? 'L' : 'D'}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{match.type}</p>
            <p className="text-xs text-gray-600 dark:text-white/60">vs {match.opponent}</p>
          </div>
        </div>
        <span className="shrink-0 text-xs font-semibold text-gray-900 dark:text-white/90 sm:text-sm">{formatMatchDate(match.date)}</span>
      </div>

      {/* Bottom row: pills using full width */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span className="rounded-full bg-blue-500/20 px-2.5 py-1 text-[11px] font-semibold text-blue-600 dark:text-blue-200 sm:px-3 sm:text-xs">
          +{match.xp} XP
        </span>
        <span className="rounded-full bg-gray-200 px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:bg-white/10 dark:text-white/80 sm:px-3 sm:text-xs">
          <span className="inline-flex items-center gap-0.5">Access {match.access}<WCoinIcon size={14} /></span>
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${
            match.earnings > 0 ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-200' : 'bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-white/60'
          }`}
        >
          <span className="inline-flex items-center gap-0.5">Winnings {match.earnings}<WCoinIcon size={14} /></span>
        </span>
      </div>
    </motion.div>
  );
}
