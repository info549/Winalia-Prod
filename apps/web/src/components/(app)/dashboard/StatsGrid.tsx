'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart2, Clock, Coins, DollarSign, Gamepad2, TrendingUp, Trophy } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import MiniSparkline from './MiniSparkline';

type Stat = {
  label: string;
  value: string;
  delta: string;
  helper: string;
  progress: number;
  iconName?: string;
  sparklineData?: number[];
};

type StatsGridProps = {
  stats: Stat[];
  extraStats?: Stat[];
  hideLink?: boolean;
};

const iconMap: Record<string, typeof Trophy> = {
  Trophy,
  Gamepad2,
  BarChart2,
  TrendingUp,
  Coins,
  DollarSign,
  Clock,
};

const labelFallbackMap: Record<string, typeof Trophy> = {
  'Win rate': Trophy,
  'Matches played': Gamepad2,
  'Total Earnings': BarChart2,
  'Rank progress': TrendingUp,
};

const resolveStatIcon = (label: string, iconName?: string) => {
  if (iconName) {
    const Icon = iconMap[iconName as keyof typeof iconMap];
    if (Icon) {
      return Icon;
    }
  }
  return labelFallbackMap[label] ?? Trophy;
};

export default function StatsGrid({ stats, extraStats = [], hideLink = false }: StatsGridProps) {
  const variants = useAccessibleVariants();

  const renderStatCard = (stat: Stat, index: number, delayOffset = 0) => {
    const Icon = resolveStatIcon(stat.label, stat.iconName);
    return (
      <motion.div
        key={`${stat.label}-${index}`}
        variants={variants.cardEntrance}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-lg transition-all duration-300 hover:border-gray-300 hover:shadow-xl dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d] dark:hover:border-white/10"
      >
        <div className="absolute -right-6 -top-6 h-12 w-12 rounded-full bg-winalia-violet/20 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-70" />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              tabIndex={0}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg shadow-winalia-violet/20"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </motion.div>
            <div className="flex items-center gap-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + delayOffset + index * 0.1 }}
              >
                <MiniSparkline 
                  data={stat.sparklineData}
                  trend={stat.delta.includes('-') ? 'down' : 'up'}
                  color={stat.delta.includes('-') ? '#ef4444' : '#10b981'}
                />
              </motion.div>
              <motion.span
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + delayOffset + index * 0.1 }}
                className={`text-xs font-bold ${
                  stat.delta.includes('-') ? 'text-red-400' : 'text-emerald-400'
                }`}
              >
                {stat.delta}
              </motion.span>
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 transition-colors duration-300 group-hover:text-gray-600 dark:text-slate-400 dark:group-hover:text-slate-300">
              {stat.label}
            </p>
            <div className="flex items-end gap-2">
              <motion.p
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + delayOffset + index * 0.1, type: 'spring', stiffness: 120 }}
                className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-gray-800 dark:text-white dark:group-hover:text-white/95"
              >
                {stat.value}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.45 + delayOffset + index * 0.1 }}
                className="text-xs text-gray-400 transition-colors duration-300 group-hover:text-gray-500 dark:text-slate-500 dark:group-hover:text-slate-400"
              >
                {stat.helper}
              </motion.p>
            </div>
          </div>

          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100 ring-1 ring-inset ring-gray-200 dark:bg-white/5 dark:ring-white/10"
            role="progressbar"
            aria-valuenow={stat.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${stat.label} progress`}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stat.progress}%` }}
              transition={{ duration: 1.2, delay: 0.5 + delayOffset + index * 0.15, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-amber-400"
            />
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(20)}
      className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-4 shadow-lg dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div className="flex items-center">
          <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">Your Stats</h2>
        </div>
        {!hideLink && (
          <Link href="/profile/stats" className="text-xs font-medium text-winalia-rose transition-colors hover:text-white sm:text-sm">
            View all
          </Link>
        )}
      </div>

      <motion.div
        variants={variants.staggerItems(0.08)}
        initial="hidden"
        animate="visible"
        className="grid h-full flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:grid-rows-2 sm:gap-4"
      >
        {stats.map((stat, index) => renderStatCard(stat, index))}
      </motion.div>

      {extraStats.length > 0 && (
        <motion.div
          variants={variants.fadeInUp(8)}
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {extraStats.map((stat, index) => renderStatCard(stat, index, 0.2))}
        </motion.div>
      )}
    </motion.div>
  );
}
