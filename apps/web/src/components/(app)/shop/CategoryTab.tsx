'use client';

import { motion } from 'framer-motion';

type CategoryTabProps = {
  category: string;
  isActive: boolean;
  onClick: () => void;
};

export default function CategoryTab({ category, isActive, onClick }: CategoryTabProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-all duration-200 ${
        isActive
          ? 'bg-winalia-violet text-white shadow-lg scale-105'
          : 'bg-gray-100 text-gray-600 hover:text-gray-900 dark:bg-white/5 dark:text-white/60 dark:hover:text-white'
      } sm:text-sm`}
      aria-pressed={isActive}
      aria-label={`Filter by ${category}`}
    >
      {category}
    </motion.button>
  );
}
