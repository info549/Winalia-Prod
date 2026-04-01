'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';

type ErrorBannerProps = {
  message: string;
  onRetry?: () => void;
  variant?: 'inline' | 'card';
};

export default function ErrorBanner({
  message,
  onRetry,
  variant = 'inline',
}: ErrorBannerProps) {
  if (variant === 'card') {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/5 p-8 text-center">
        <AlertTriangle className="mb-3 h-10 w-10 text-rose-500" />
        <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
          Something went wrong
        </h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-white/60">{message}</p>
        {onRetry && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </motion.button>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 p-4 dark:border-rose-400/30 dark:bg-rose-400/10"
    >
      <div className="flex items-center gap-3">
        <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
        <p className="text-sm font-medium text-rose-800 dark:text-rose-200">{message}</p>
      </div>
      {onRetry && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRetry}
          className="rounded-lg p-2 text-rose-600 transition-colors hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-400/20"
        >
          <RefreshCw className="h-4 w-4" />
        </motion.button>
      )}
    </motion.div>
  );
}
