'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Crown, Star } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import RankBadge from './RankBadge';
import WCoinIcon from '@/components/shared/WCoinIcon';

type PlayerRowProps = {
  player: {
    rank: number;
    username: string;
    avatar: string;
    countryFlag?: string;
    country?: string;
    division: string;
    winRate: number;
    isPremium?: boolean;
    game?: string;
    points?: number;
    earnings?: number;
  };
  isRankedMode: boolean;
  getDivisionBadgeSrc: (division: string) => string;
};

export default function PlayerRow({ player, isRankedMode, getDivisionBadgeSrc }: PlayerRowProps) {
  const variants = useAccessibleVariants();
  const countryFlag = player.countryFlag ?? '🌐';
  const countryLabel = player.country ?? 'Global';

  return (
    <motion.div
      variants={variants.fadeInUp(player.rank * 2)}
      whileHover={{ x: 4, scale: 1.01, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.99 }}
      className="grid grid-cols-12 items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
    >
      {/* Player Info */}
      <div className="col-span-7 sm:col-span-5 md:col-span-5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <RankBadge rank={player.rank} />
        </div>
        <div className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-gray-200 dark:ring-white/10">
          <Image src={player.avatar} alt={player.username} width={40} height={40} className="h-full w-full object-cover" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-gray-900 dark:text-white">{player.username}</span>
            {!isRankedMode && player.isPremium && (
              <span className="inline-flex items-center justify-center rounded-full bg-amber-500/10 p-1 text-amber-300" title="Premium player">
                <Crown className="h-3 w-3" />
              </span>
            )}
            <span className="text-base leading-none" role="img" aria-label={countryLabel} title={countryLabel}>
              {countryFlag}
            </span>
          </div>
          <p className="text-xs text-gray-600 dark:text-white/50 sm:hidden">
            {isRankedMode ? player.division : `Game ${player.game ?? '—'}`}
          </p>
        </div>
      </div>

      {/* Division/Game */}
      {isRankedMode ? (
        <div className="col-span-2 hidden sm:flex flex-col items-center justify-center gap-1">
          <div className="relative h-12 w-12">
            <Image
              src={getDivisionBadgeSrc(player.division)}
              alt={`${player.division} badge`}
              width={48}
              height={48}
              className="h-12 w-12 object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
            />
          </div>
          <span className="text-xs font-semibold text-gray-600 dark:text-white/70">{player.division}</span>
        </div>
      ) : (
        <div className="col-span-2 hidden sm:flex justify-center">
          <div className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
            {player.game ?? '—'}
          </div>
        </div>
      )}

      {/* Points/Earnings */}
      <div className="col-span-3 flex justify-center">
        <div className="flex items-center gap-1.5">
          {isRankedMode ? (
            <>
              <Star className="h-4 w-4 text-winalia-violet" fill="currentColor" />
              <span className="font-bold text-gray-900 dark:text-white">{player.points?.toLocaleString() ?? '0'}</span>
            </>
          ) : (
            <>
              <span className="font-bold text-gray-900 dark:text-white">{player.earnings?.toLocaleString() ?? '0'}</span>
              <WCoinIcon size={20} />
            </>
          )}
        </div>
      </div>

      {/* Win Rate */}
      <div className="col-span-2 flex items-center justify-end sm:justify-center overflow-hidden">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block h-1.5 w-16 rounded-full bg-gray-200 overflow-hidden dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: `${player.winRate}%` }} />
          </div>
          <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-white/70 whitespace-nowrap">{player.winRate}%</span>
        </div>
      </div>
    </motion.div>
  );
}
