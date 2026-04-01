'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Search } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type EmptyLeaderboardProps = {
  type: 'players' | 'teams';
  hasSearch?: boolean;
};

export default function EmptyLeaderboard({ type, hasSearch = false }: EmptyLeaderboardProps) {
  const variants = useAccessibleVariants();
  const Icon = type === 'teams' ? Users : Trophy;

  return (
    <motion.div
      variants={variants.fadeInUp(0)}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-white/5">
        {hasSearch ? (
          <Search className="h-8 w-8 text-gray-400 dark:text-white/40" />
        ) : (
          <Icon className="h-8 w-8 text-gray-400 dark:text-white/40" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {hasSearch ? 'No results found' : `No ${type} yet`}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-gray-600 dark:text-white/60">
        {hasSearch
          ? `Try adjusting your search or filters to find ${type}.`
          : `Be the first to compete and climb the ${type} leaderboard!`}
      </p>
    </motion.div>
  );
}
