'use client';

import { motion } from 'framer-motion';
import { Eye, Radio } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import StatBadge from './StatBadge';

function formatViews(views: number): string {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
}

type WatchHeaderProps = {
  liveCount: number;
  totalViewers: number;
};

export default function WatchHeader({ liveCount, totalViewers }: WatchHeaderProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(0)}
      initial="hidden"
      animate="visible"
      className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Winalia Streams</h1>
        <p className="text-sm text-gray-600 dark:text-white/60">Watch live Twitch streams with #Winalia tag</p>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2">
          <StatBadge icon={Radio} label={`${liveCount} Live`} variant="live" animate />
          <StatBadge icon={Eye} label={`${formatViews(totalViewers)} watching`} />
        </div>
      </div>
    </motion.div>
  );
}
