'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import RecentMatchCard from './RecentMatchCard';

type Match = {
  id: number;
  type: string;
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
};

type RankedActivitySectionProps = {
  recentMatches: Match[];
};

export default function RankedActivitySection({ recentMatches }: RankedActivitySectionProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(22)}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-[0_25px_60px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d101f] dark:to-[#080912] dark:text-white dark:shadow-2xl sm:rounded-3xl sm:p-6"
    >
      <div className="mb-3 sm:mb-5">
        <h3 className="text-lg font-semibold sm:text-xl">Ranked activity</h3>
      </div>

      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-2 sm:gap-3"
      >
        {recentMatches.map((match, index) => (
          <RecentMatchCard
            key={match.id}
            match={match}
            index={index}
            isLatest={index === 0}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}
