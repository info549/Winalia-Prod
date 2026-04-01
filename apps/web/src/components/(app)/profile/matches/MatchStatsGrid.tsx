'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Trophy, TrendingUp, DollarSign, type LucideIcon } from 'lucide-react';
import WCoinIcon from '@/components/shared/WCoinIcon';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { MatchStatsSummary } from '@/types/matches';

interface MatchStatsGridProps {
  stats: MatchStatsSummary;
}

export function MatchStatsGrid({ stats }: MatchStatsGridProps) {
  const variants = useAccessibleVariants();
  const totalMatches = stats.totalMatches ?? 0;
  const wins = stats.wins ?? 0;
  const winRate = stats.winRate ?? (totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0);
  const totalEarnings = stats.totalEarnings ?? 0;

  const statItems: { label: string; value: string | number; icon: LucideIcon; iconColor: string; iconBg: string; showCoin?: boolean }[] = [
    { label: 'Total Matches', value: totalMatches, icon: Gamepad2, iconColor: 'text-blue-500', iconBg: 'bg-blue-500/10' },
    { label: 'Wins', value: wins, icon: Trophy, iconColor: 'text-amber-500', iconBg: 'bg-amber-500/10' },
    { label: 'Win Rate', value: `${winRate}%`, icon: TrendingUp, iconColor: 'text-emerald-500', iconBg: 'bg-emerald-500/10' },
    { label: 'Total Earnings', value: totalEarnings, icon: DollarSign, iconColor: 'text-purple-500', iconBg: 'bg-purple-500/10', showCoin: true },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {statItems.map((stat, index) => (
        <motion.div
          key={stat.label}
          variants={variants.cardEntrance}
          custom={index}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
        >
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${stat.iconBg}`}>
              <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">{('showCoin' in stat && stat.showCoin) ? <span className="inline-flex items-center gap-1">{stat.value}<WCoinIcon size={22} /></span> : stat.value}</p>
              <p className="mt-1 text-xs text-gray-600 dark:text-white/60 sm:text-sm">{stat.label}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}