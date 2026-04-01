'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type ProgressCardProps = {
  currentRank: string;
  nextDivision: string;
  progress: number;
  progressChange: string;
};

export default function ProgressCard({ currentRank, nextDivision, progress, progressChange }: ProgressCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(6)}
      whileHover={{ y: -2, scale: 1.01 }}
      className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:shadow-none cursor-pointer"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-white/70">
            Currently at <span className="font-semibold text-slate-900 dark:text-white">{currentRank}</span>
          </p>
        </div>
        <div className="text-sm text-slate-500 dark:text-white/60">
          <span>{progressChange}</span>
          <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
            +9%
          </span>
        </div>
      </div>
      <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-white/60">
        <span>Next division · {nextDivision}</span>
        <span>{progress}% to promote</span>
      </div>
    </motion.div>
  );
}
