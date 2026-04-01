'use client';

import { motion } from 'framer-motion';

type TimeFilterButtonProps = {
  filter: string;
  isActive: boolean;
  onClick: () => void;
};

export default function TimeFilterButton({ filter, isActive, onClick }: TimeFilterButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-winalia-violet text-white shadow-lg shadow-winalia-violet/20'
          : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10'
      }`}
    >
      {filter}
    </motion.button>
  );
}
