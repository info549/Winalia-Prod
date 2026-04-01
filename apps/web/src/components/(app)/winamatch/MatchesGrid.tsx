'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import MatchCard from './MatchCard';
import { Match } from './utils';

type MatchesGridProps = {
  matches: Match[];
  onJoin: (id: number) => void;
};

export default function MatchesGrid({ matches, onJoin }: MatchesGridProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} onJoin={onJoin} />
      ))}
    </motion.div>
  );
}
