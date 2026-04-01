'use client';

import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import YourMatchCard from './YourMatchCard';
import EmptyState from './EmptyState';
import { Match } from './utils';

type MyMatchesSectionProps = {
  matches: Match[];
  onBrowsePublic: () => void;
};

export default function MyMatchesSection({ matches, onBrowsePublic }: MyMatchesSectionProps) {
  const variants = useAccessibleVariants();

  if (matches.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="You haven't joined any matches yet"
        description="Join an active match to see it here"
        actionLabel="Browse Public Matches"
        onAction={onBrowsePublic}
      />
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {matches.map((match) => (
        <YourMatchCard key={match.id} match={match} />
      ))}
    </motion.div>
  );
}
