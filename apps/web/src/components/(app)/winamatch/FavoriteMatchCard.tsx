'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { CoinIcon, type FavoriteMatch } from './utils';

interface FavoriteMatchCardProps {
  favorite: FavoriteMatch;
  onCreateMatch: () => void;
}

export default function FavoriteMatchCard({ favorite, onCreateMatch }: FavoriteMatchCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.cardEntrance}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:border-winalia-violet/30 hover:shadow-xl hover:shadow-winalia-violet/5 dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
    >
      <div className="px-5 py-4">
        <h3 className="mb-4 text-base font-bold text-gray-900 dark:text-white">{favorite.name}</h3>

        <div className="mb-4 grid grid-cols-3 gap-3 text-center">
          <div className="flex flex-col items-center">
            <span className="mb-1 block text-xs font-medium text-gray-500 dark:text-white/50">Region</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{favorite.region}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="mb-1 block text-xs font-medium text-gray-500 dark:text-white/50">First To</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{favorite.firstTo}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="mb-1 block text-xs font-medium text-gray-500 dark:text-white/50">Platform</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{favorite.platform}</span>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-8 text-center">
          <div className="flex flex-col items-center">
            <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Entry</span>
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-base font-bold text-gray-900 dark:text-white">{favorite.entryAmount.toFixed(2)}</span>
              <CoinIcon size={18} />
            </div>
          </div>
          <div className="flex flex-col items-center">
            <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Prize</span>
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-base font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                {favorite.prize.toFixed(2)}
              </span>
              <CoinIcon size={18} />
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCreateMatch}
          className="w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:shadow-xl hover:shadow-winalia-rose/40"
        >
          Create Now
        </motion.button>
      </div>
    </motion.div>
  );
}
