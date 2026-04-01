'use client';

import { motion } from 'framer-motion';
import { Radio } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { type TwitchStream } from '@/data/mocks/watchMocks';
import LiveStreamCard from './LiveStreamCard';
import EmptyState from './EmptyState';
import WatchSkeleton from './WatchSkeleton';

type StreamsGridProps = {
  streams: TwitchStream[];
  isLoading: boolean;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
};

export default function StreamsGrid({
  streams,
  isLoading,
  hasActiveFilters,
  onClearFilters,
}: StreamsGridProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.section
      variants={variants.fadeInUp(6)}
      initial="hidden"
      animate="visible"
    >
      {isLoading ? (
        <WatchSkeleton />
      ) : streams.length > 0 ? (
        <motion.div
          variants={variants.staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {streams.map((stream, index) => (
            <LiveStreamCard key={stream.id} stream={stream} index={index} />
          ))}
        </motion.div>
      ) : (
        <EmptyState
          icon={Radio}
          title="No live streams found"
          description={
            hasActiveFilters
              ? 'Try adjusting your search or filters'
              : 'No streamers are currently live with #Winalia tag'
          }
          action={
            hasActiveFilters
              ? { label: 'Clear filters', onClick: onClearFilters }
              : undefined
          }
        />
      )}
    </motion.section>
  );
}
