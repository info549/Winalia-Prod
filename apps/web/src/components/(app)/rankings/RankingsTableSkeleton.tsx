'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export default function RankingsTableSkeleton({ rows = 10 }: { rows?: number }) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="divide-y divide-gray-200 dark:divide-white/5"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <motion.div
          key={index}
          variants={variants.fadeInUp(index * 2)}
          className="grid grid-cols-12 items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4"
        >
          {/* Rank/Badge */}
          <div className="col-span-7 sm:col-span-5 md:col-span-5 flex items-center gap-3">
            <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
            <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-24 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
              <div className="h-3 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
            </div>
          </div>

          {/* Division/Game */}
          <div className="col-span-2 hidden sm:flex justify-center">
            <div className="h-12 w-12 animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
          </div>

          {/* Points/Earnings */}
          <div className="col-span-3 flex justify-center">
            <div className="h-5 w-16 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
          </div>

          {/* Win Rate */}
          <div className="col-span-2 flex items-center justify-end sm:justify-center overflow-hidden">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden sm:block h-1.5 w-16 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
              <div className="h-4 w-8 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
