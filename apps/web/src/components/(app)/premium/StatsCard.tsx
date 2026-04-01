import { motion } from 'framer-motion';
import type { PremiumStat } from '@/types/premium';

// Icon mapping from string names to Lucide components
import {
  Users,
  ThumbsUp,
  Clock,
  Star,
  Trophy,
  Activity,
} from 'lucide-react';

const iconMap: Record<string, any> = {
  'Users': Users,
  'ThumbsUp': ThumbsUp,
  'Clock': Clock,
  'Star': Star,
  'Trophy': Trophy,
  'Activity': Activity,
};

interface StatsCardProps {
  stat: PremiumStat;
  index: number;
}

export function StatsCard({ stat, index }: StatsCardProps) {
  // Map icon name to actual Lucide component
  const IconComponent = typeof stat.icon === 'string' 
    ? iconMap[stat.icon] || Star 
    : stat.icon || Star;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="rounded-xl border border-gray-200 bg-white p-4 text-center dark:border-white/5 dark:bg-white/[0.02]"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet/20 to-winalia-rose/20">
        <IconComponent className="h-6 w-6 text-winalia-violet" />
      </div>
      <h4 className="mt-3 font-bold text-gray-900 dark:text-white text-lg">{stat.value}</h4>
      <p className="mt-1 text-xs text-gray-600 dark:text-white/50">{stat.label}</p>
    </motion.div>
  );
}
