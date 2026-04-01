'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type StatsCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconGradient: string;
  badge: string;
  badgeClasses: string;
  progress: number;
  progressGradient: string;
  index: number;
};

export default function StatsCard({
  label,
  value,
  icon: Icon,
  iconGradient,
  badge,
  badgeClasses,
  progress,
  progressGradient,
  index,
}: StatsCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(index * 2)}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_15px_35px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-gradient-to-br dark:from-[#10142d] dark:via-[#0b0f1f] dark:to-[#160b24] dark:text-white dark:shadow-xl cursor-pointer"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-60">
        <div className="absolute inset-y-0 left-1/2 w-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-white/10 to-transparent blur-3xl" />
      </div>
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${iconGradient} text-white shadow-lg`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold border border-transparent ${badgeClasses} dark:border-white/5`}
          >
            {badge}
          </span>
        </div>

        <div>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          <p className="text-sm text-slate-500 dark:text-white/60">{label}</p>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${progressGradient}`}
            style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
