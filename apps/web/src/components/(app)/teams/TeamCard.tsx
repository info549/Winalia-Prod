'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

type TeamCardProps = {
  id: number;
  name: string;
  tag: string;
  logo: string;
  members: number;
  rank: number;
  wins: number;
  recruiting?: boolean;
  onViewClick: () => void;
  delay?: number;
};

export default function TeamCard({
  name,
  tag,
  logo,
  members,
  rank,
  wins,
  onViewClick,
}: TeamCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-lg transition-shadow duration-200 hover:shadow-xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-xl ring-2 ring-gray-200 transition-all duration-200 group-hover:ring-winalia-violet/30 dark:ring-white/10">
            <Image
              src={logo}
              alt={name}
              width={56}
              height={56}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900 transition-colors duration-200 group-hover:text-winalia-violet dark:text-white">
                {name}
              </h3>
              <span className="text-xs text-gray-500 dark:text-white/50">[{tag}]</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-white/60">Rank #{rank}</p>
          </div>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-gray-100 p-2 text-center transition-colors duration-200 group-hover:bg-gray-200 dark:bg-white/5 dark:group-hover:bg-white/10">
          <p className="text-sm font-bold text-gray-900 dark:text-white">
            {members}/5
          </p>
          <p className="text-[10px] text-gray-500 dark:text-white/50">Members</p>
        </div>
        <div className="rounded-lg bg-gray-100 p-2 text-center transition-colors duration-200 group-hover:bg-gray-200 dark:bg-white/5 dark:group-hover:bg-white/10">
          <p className="text-sm font-bold text-gray-900 dark:text-white">{wins}</p>
          <p className="text-[10px] text-gray-500 dark:text-white/50">Wins</p>
        </div>
        <div className="rounded-lg bg-gray-100 p-2 text-center transition-colors duration-200 group-hover:bg-gray-200 dark:bg-white/5 dark:group-hover:bg-white/10">
          <p className="text-sm font-bold text-gray-900 dark:text-white">#{rank}</p>
          <p className="text-[10px] text-gray-500 dark:text-white/50">Rank</p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-winalia-violet/10 px-4 py-2 text-sm font-medium text-winalia-violet transition-colors duration-200 hover:bg-winalia-violet/20 dark:bg-winalia-violet/20 dark:hover:bg-winalia-violet/30"
        onClick={onViewClick}
      >
        <ExternalLink className="h-4 w-4" />
        View
      </motion.button>
    </motion.div>
  );
}
