'use client';

import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type ErrorBannerProps = {
  message: string;
  onRetry?: () => void;
};

export default function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(0)}
      initial="hidden"
      animate="visible"
      className="rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-500/20 dark:bg-red-500/10"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-600 dark:text-red-400" />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-red-900 dark:text-red-200">
            Failed to load rankings
          </h3>
          <p className="mt-1 text-sm text-red-700 dark:text-red-300">{message}</p>
        </div>
        {onRetry && (
          <motion.button
            onClick={onRetry}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
