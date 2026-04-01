'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import WCoinIcon from '@/components/shared/WCoinIcon';

type TeamRowProps = {
  team: {
    rank: number;
    name: string;
    tag: string;
    logo?: string;
    matches: number;
    members: number;
    earnings: number;
    winRate: number;
  };
};

export default function TeamRow({ team }: TeamRowProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(team.rank * 2)}
      whileHover={{ x: 4, scale: 1.01, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.99 }}
      className="grid grid-cols-12 items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
    >
      {/* Team Info */}
      <div className="col-span-7 sm:col-span-5 md:col-span-5 flex items-center gap-3">
        <span className="w-8 text-center text-sm font-semibold text-gray-600 dark:text-white/70">{team.rank}</span>
        <div className="relative h-10 w-10 overflow-hidden rounded-2xl ring-2 ring-gray-200 dark:ring-white/10">
          {team.logo ? (
            <Image src={team.logo} alt={team.name} width={40} height={40} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6f3afc] to-[#b15cff] text-sm font-bold text-white">
              {team.name.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
        <div>
          <span className="font-medium text-gray-900 dark:text-white">{team.name}</span>
          <p className="text-xs text-gray-600 dark:text-white/60">[{team.tag}] · {team.matches} matches</p>
        </div>
      </div>

      {/* Members */}
      <div className="col-span-2 hidden sm:flex justify-center text-sm text-gray-600 dark:text-white/70">
        {team.members} members
      </div>

      {/* Earnings */}
      <div className="col-span-3 flex justify-center">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-gray-900 dark:text-white">{team.earnings.toLocaleString()}</span>
          <WCoinIcon size={20} />
        </div>
      </div>

      {/* Win Rate */}
      <div className="col-span-2 flex items-center justify-end sm:justify-center overflow-hidden">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: `${team.winRate}%` }} />
          </div>
          <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-white/70 whitespace-nowrap">{team.winRate}%</span>
        </div>
      </div>
    </motion.div>
  );
}
