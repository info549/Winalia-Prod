'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import FavoriteMatchCard from './FavoriteMatchCard';
import { FavoriteMatch } from './utils';

type FavoritesSectionProps = {
  favorites: FavoriteMatch[];
  onCreateMatch: () => void;
};

export default function FavoritesSection({ favorites, onCreateMatch }: FavoritesSectionProps) {
  const variants = useAccessibleVariants();

  return (
    <div className="space-y-4">
      <div className="mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-winalia-violet" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Your Favorites Matches</h2>
      </div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {favorites.map((favorite) => (
          <FavoriteMatchCard key={favorite.id} favorite={favorite} onCreateMatch={onCreateMatch} />
        ))}
      </motion.div>
    </div>
  );
}
