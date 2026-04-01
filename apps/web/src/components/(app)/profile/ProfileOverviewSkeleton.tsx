'use client';

import { motion } from 'framer-motion';

export default function ProfileOverviewSkeleton() {
  return (
    <div className="space-y-5 sm:space-y-6" aria-label="Loading profile">
      {/* Avatar Section Skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-40 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
              <div className="h-4 w-56 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
            </div>
          </div>
          <div className="h-9 w-32 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
        </div>
      </motion.div>

      {/* Flag and Display Name Grid Skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid gap-4 lg:grid-cols-2"
      >
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="mb-3 h-5 w-24 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 sm:mb-4" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="mb-3 h-5 w-32 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 sm:mb-4" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
      </motion.div>

      {/* Epic and Decoration Grid Skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="grid gap-4 lg:grid-cols-2"
      >
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="mb-3 h-5 w-36 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 sm:mb-4" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="mb-3 h-5 w-40 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 sm:mb-4" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
      </motion.div>

      {/* Social Connections Skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="h-5 w-40 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
          <div className="h-9 w-28 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-white/5 dark:bg-white/5"
            >
              <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-20 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
                <div className="h-3 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Preferences Skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="grid gap-4 lg:grid-cols-2"
      >
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="mb-3 h-5 w-36 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 sm:mb-4" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="mb-3 h-5 w-32 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 sm:mb-4" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
      </motion.div>
    </div>
  );
}
