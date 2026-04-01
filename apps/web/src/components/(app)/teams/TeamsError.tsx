'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

type TeamsErrorProps = {
  message?: string;
  onRetry?: () => void;
};

export default function TeamsError({ message, onRetry }: TeamsErrorProps) {
  return (
    <div className="flex min-h-[400px] items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex max-w-md flex-col items-center gap-4 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 dark:bg-red-500/20">
          <AlertCircle className="h-8 w-8 text-red-500 dark:text-red-400" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Failed to Load Teams</h3>
          <p className="text-sm text-gray-600 dark:text-white/60">
            {message || 'An error occurred while loading teams. Please try again.'}
          </p>
        </div>
        {onRetry && (
          <motion.button
            type="button"
            onClick={onRetry}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl"
          >
            Try Again
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}
