'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export default function StatsSkeleton() {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <motion.div
          key={index}
          variants={variants.fadeInUp(index * 2)}
          className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
        >
          <div className="space-y-3">
            <div className="h-10 w-10 animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
            <div className="h-8 w-20 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-3 w-24 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
