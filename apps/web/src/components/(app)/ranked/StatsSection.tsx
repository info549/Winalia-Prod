'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import StatsCard from './StatsCard';

type StatCardData = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconGradient: string;
  badge: string;
  badgeClasses: string;
  progress: number;
  progressGradient: string;
};

type StatsSectionProps = {
  statsCards: StatCardData[];
};

export default function StatsSection({ statsCards }: StatsSectionProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(15)}
      className="space-y-6 text-slate-900 dark:text-white"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Your stats</h3>
        </div>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {statsCards.map((stat, index) => (
          <StatsCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            iconGradient={stat.iconGradient}
            badge={stat.badge}
            badgeClasses={stat.badgeClasses}
            progress={stat.progress}
            progressGradient={stat.progressGradient}
            index={index}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}
