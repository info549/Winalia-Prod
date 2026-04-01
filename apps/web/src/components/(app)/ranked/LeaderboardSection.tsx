'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import HeroMetricCard from './HeroMetricCard';
import LeaderboardHeader from './LeaderboardHeader';
import LeaderboardPlayerRow from './LeaderboardPlayerRow';
import YourPositionRow from './YourPositionRow';
import SearchBar from './SearchBar';

type Player = {
  rank: number;
  username: string;
  avatar: string;
  division: string;
  points: number;
  winRate: number;
};

type HeroMetric = {
  label: string;
  value: string;
  iconName: 'Users' | 'Target' | 'Zap' | 'Trophy';
  gradient: string;
};

type LeaderboardSectionProps = {
  heroMetrics: HeroMetric[];
  filteredPlayers: Player[];
  yourStats: {
    rank: number;
    division: string;
    points: number;
    winRate: number;
  };
  searchQuery: string;
  onSearchChange: (value: string) => void;
  prizes: string[];
  getDivisionBadgeSrc: (division: string) => string | undefined;
};

export default function LeaderboardSection({
  heroMetrics,
  filteredPlayers,
  yourStats,
  searchQuery,
  onSearchChange,
  prizes,
  getDivisionBadgeSrc,
}: LeaderboardSectionProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(20)}
      className="space-y-6"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(25)}
        className="space-y-4"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Leaderboard</h2>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search players..."
          />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants.staggerContainer}
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {heroMetrics.map((metric, index) => (
            <HeroMetricCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              iconName={metric.iconName}
              gradient={metric.gradient}
              index={index}
            />
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(30)}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_45px_rgba(15,23,42,0.08)] dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18] dark:shadow-xl"
      >
        <LeaderboardHeader />

        <div className="grid grid-cols-12 gap-2 sm:gap-3 border-b border-slate-100 px-3 sm:px-6 py-3 text-xs font-medium text-slate-500 dark:border-white/5 dark:text-white/60">
          <div className="col-span-7 sm:col-span-5 lg:col-span-4">Player</div>
          <div className="col-span-2 hidden text-center sm:block lg:col-span-2">Division</div>
          <div className="col-span-3 text-center sm:col-span-2 lg:col-span-2">Elo</div>
          <div className="col-span-4 hidden text-center md:block lg:col-span-2">Cash Prize</div>
          <div className="col-span-2 text-right sm:text-center sm:col-span-3 lg:col-span-2">Win Rate</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            variants={variants.staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="divide-y divide-slate-100 dark:divide-white/5"
          >
            {filteredPlayers.map((player) => (
              <LeaderboardPlayerRow
                key={player.rank}
                player={player}
                prize={prizes[player.rank - 1]}
                getDivisionBadgeSrc={getDivisionBadgeSrc}
              />
            ))}

            <YourPositionRow
              rank={yourStats.rank}
              division={yourStats.division}
              points={yourStats.points}
              winRate={yourStats.winRate}
              getDivisionBadgeSrc={getDivisionBadgeSrc}
            />
          </motion.div>
        </AnimatePresence>

        <div className="border-t border-slate-100 p-3 sm:p-4 text-center dark:border-white/5">
          <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="inline-flex">
            <Link
              href="/rankings"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
