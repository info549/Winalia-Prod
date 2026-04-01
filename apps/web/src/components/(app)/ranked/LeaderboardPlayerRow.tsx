'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Crown, Medal, Star, LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type LeaderboardPlayerRowProps = {
  player: {
    rank: number;
    username: string;
    avatar: string;
    division: string;
    points: number;
    winRate: number;
  };
  prize?: string;
  getDivisionBadgeSrc: (division: string) => string | undefined;
};

const getRankBadge = (rank: number): { icon: LucideIcon; color: string; bg: string } | null => {
  if (rank === 1) return { icon: Crown, color: 'text-amber-400', bg: 'bg-amber-500/20' };
  if (rank === 2) return { icon: Medal, color: 'text-gray-300', bg: 'bg-gray-500/20' };
  if (rank === 3) return { icon: Medal, color: 'text-amber-600', bg: 'bg-amber-600/20' };
  return null;
};

export default function LeaderboardPlayerRow({ player, prize, getDivisionBadgeSrc }: LeaderboardPlayerRowProps) {
  const variants = useAccessibleVariants();
  const rankBadge = getRankBadge(player.rank);
  const divisionBadge = getDivisionBadgeSrc(player.division);

  return (
    <motion.div
      variants={variants.fadeInUp(player.rank * 2)}
      whileHover={{ backgroundColor: 'rgba(15,23,42,0.04)', x: 4, scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      className="grid grid-cols-12 items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-slate-800 transition-colors cursor-pointer dark:text-white"
    >
      <div className="col-span-7 sm:col-span-5 lg:col-span-4 flex items-center gap-3">
        <div className="flex items-center gap-2">
          {rankBadge ? (
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${rankBadge.bg}`}>
              <rankBadge.icon className={`h-4 w-4 ${rankBadge.color}`} />
            </div>
          ) : (
            <span className="w-8 text-center text-base font-bold text-slate-400 dark:text-white/60">{player.rank}</span>
          )}
        </div>
        <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-slate-100 dark:ring-white/10">
          <Image src={player.avatar} alt={player.username} width={40} height={40} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="font-medium">{player.username}</p>
          <p className="text-xs text-slate-500 sm:hidden dark:text-white/50">{player.division}</p>
        </div>
      </div>

      <div className="col-span-2 hidden sm:flex lg:col-span-2 justify-center">
        {divisionBadge ? (
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="relative h-12 w-12">
              <Image
                src={divisionBadge}
                alt={`${player.division} badge`}
                width={48}
                height={48}
                className="h-12 w-12 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
                priority={player.rank <= 3}
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-white/60">
              {player.division}
            </span>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-purple-600 to-purple-400 px-2.5 py-1 text-xs font-medium text-white">
            {player.division}
          </span>
        )}
      </div>

      <div className="col-span-3 sm:col-span-2 lg:col-span-2 flex justify-center">
        <div className="flex items-center gap-1.5">
          <Star className="h-4 w-4 text-winalia-violet" fill="currentColor" />
          <span className="font-bold text-slate-800 dark:text-white">{player.points?.toLocaleString() ?? '0'}</span>
        </div>
      </div>

      {prize !== undefined && (
        <div className="col-span-4 hidden md:flex lg:col-span-2 justify-center">
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
            {prize}
          </span>
        </div>
      )}

      <div className="col-span-2 sm:col-span-3 lg:col-span-2 flex items-center justify-end sm:justify-center overflow-hidden">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: `${player.winRate}%` }} />
          </div>
          <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-white/70 whitespace-nowrap">{player.winRate}%</span>
        </div>
      </div>
    </motion.div>
  );
}
