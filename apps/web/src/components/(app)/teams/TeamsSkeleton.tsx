'use client';

import { motion } from 'framer-motion';

export default function TeamsSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header skeleton */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-8 w-32 animate-pulse rounded-lg bg-gray-300 dark:bg-white/10" />
          <div className="h-4 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-white/5" />
        </div>
        <div className="h-10 w-32 animate-pulse rounded-lg bg-gray-300 dark:bg-white/10" />
      </div>

      {/* Search skeleton */}
      <div className="h-11 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-white/5" />

      {/* Teams grid skeleton */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start gap-3">
              <div className="h-14 w-14 animate-pulse rounded-xl bg-gray-200 dark:bg-white/5" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-32 animate-pulse rounded bg-gray-300 dark:bg-white/10" />
                <div className="h-4 w-20 animate-pulse rounded bg-gray-200 dark:bg-white/5" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((j) => (
                <div
                  key={j}
                  className="space-y-1 rounded-lg bg-gray-100 p-2 dark:bg-white/5"
                >
                  <div className="mx-auto h-4 w-8 animate-pulse rounded bg-gray-300 dark:bg-white/10" />
                  <div className="mx-auto h-3 w-12 animate-pulse rounded bg-gray-200 dark:bg-white/5" />
                </div>
              ))}
            </div>

            <div className="h-10 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
