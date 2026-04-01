'use client';

import { Crown, Medal } from 'lucide-react';

type RankBadgeProps = {
  rank: number;
};

const getRankBadgeConfig = (rank: number) => {
  if (rank === 1) return { icon: Crown, color: 'text-amber-400', bg: 'bg-amber-500/20' };
  if (rank === 2) return { icon: Medal, color: 'text-gray-300', bg: 'bg-gray-500/20' };
  if (rank === 3) return { icon: Medal, color: 'text-amber-600', bg: 'bg-amber-600/20' };
  return null;
};

export default function RankBadge({ rank }: RankBadgeProps) {
  const config = getRankBadgeConfig(rank);

  if (!config) {
    return (
      <span className="w-8 text-center text-base font-bold text-gray-600 dark:text-white/60">
        {rank}
      </span>
    );
  }

  const IconComponent = config.icon;

  return (
    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${config.bg}`}>
      <IconComponent className={`h-4 w-4 ${config.color}`} />
    </div>
  );
}
