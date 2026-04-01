'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type YourPositionRowProps = {
  rank: number;
  division: string;
  points: number;
  winRate: number;
  avatar?: string;
  getDivisionBadgeSrc: (division: string) => string | undefined;
};

export default function YourPositionRow({
  rank,
  division,
  points,
  winRate,
  avatar = '/Avatars/Legendary/Brady.png',
  getDivisionBadgeSrc,
}: YourPositionRowProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(2)}
      whileHover={{ backgroundColor: 'rgba(15,23,42,0.04)', x: 4, scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      className="grid grid-cols-12 items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-slate-800 transition-colors cursor-pointer dark:text-white"
    >
      <div className="col-span-7 sm:col-span-5 lg:col-span-4 flex items-center gap-3">
        <span className="w-8 text-center text-base font-bold text-slate-400 dark:text-white/50">#{rank}</span>
        <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-winalia-violet/40 dark:ring-winalia-violet/60">
          <Image src={avatar} alt="You" width={40} height={40} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">You</p>
          <p className="text-xs text-slate-500 sm:hidden dark:text-white/60">{division}</p>
        </div>
        <span className="ml-2 hidden sm:inline-flex rounded-full border border-winalia-violet/40 bg-winalia-violet/10 px-2 py-0.5 text-[11px] uppercase tracking-wide text-winalia-violet dark:bg-winalia-violet/25 dark:text-white">
          Your position
        </span>
      </div>

      <div className="col-span-2 hidden sm:flex lg:col-span-2 justify-center">
        {getDivisionBadgeSrc(division) ? (
          <div className="flex flex-col items-center gap-1 text-center">
            <Image
              src={getDivisionBadgeSrc(division)!}
              alt={`${division} badge`}
              width={48}
              height={48}
              className="h-12 w-12 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-white/60">
              {division}
            </span>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-purple-600 to-purple-400 px-2.5 py-1 text-xs font-medium text-white">
            {division}
          </span>
        )}
      </div>

      <div className="col-span-3 sm:col-span-2 lg:col-span-2 flex justify-center">
        <div className="flex items-center gap-1.5">
          <Star className="h-4 w-4 text-winalia-violet" fill="currentColor" />
          <span className="font-bold text-slate-900 dark:text-white">{points.toLocaleString()}</span>
        </div>
      </div>

      <div className="col-span-4 hidden md:flex lg:col-span-2 justify-center">
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500 dark:border-white/20 dark:bg-white/10 dark:text-white/80">
          — 
        </span>
      </div>

      <div className="col-span-2 sm:col-span-3 lg:col-span-2 flex items-center justify-end sm:justify-center overflow-hidden">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: `${winRate}%` }} />
          </div>
          <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-white/80 whitespace-nowrap">{winRate}%</span>
        </div>
      </div>
    </motion.div>
  );
}
