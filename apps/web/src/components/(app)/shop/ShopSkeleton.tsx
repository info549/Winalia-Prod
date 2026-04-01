'use client';

import { motion } from 'framer-motion';

export default function ShopSkeleton() {
  return (
    <div className="space-y-5 pb-14 sm:space-y-6">
      {/* Header skeleton */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-8 w-32 animate-pulse rounded-lg bg-gray-300 dark:bg-white/10" />
          <div className="h-4 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-white/5" />
        </div>
      </div>

      {/* Battle Pass skeleton */}
      <div className="h-32 w-full animate-pulse rounded-3xl bg-gradient-to-r from-purple-300 to-pink-300 dark:from-purple-900/30 dark:to-pink-900/30" />

      {/* Category tabs skeleton */}
      <div className="flex flex-wrap items-center gap-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-8 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-white/5"
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>

      {/* Product groups skeleton */}
      <div className="space-y-6">
        {[1, 2].map((groupIndex) => (
          <div
            key={groupIndex}
            className="rounded-3xl border border-gray-200 bg-white p-3.5 shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0b0f1c] dark:to-[#070910]"
          >
            <div className="border-b border-gray-200 pb-3 dark:border-white/5">
              <div className="h-6 w-32 animate-pulse rounded-lg bg-gray-300 dark:bg-white/10" />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="space-y-3">
                  <div
                    className="aspect-square w-full animate-pulse rounded-2xl bg-gray-200 dark:bg-white/5"
                    style={{ animationDelay: `${i * 50}ms` }}
                  />
                  <div className="space-y-2">
                    <div
                      className="mx-auto h-4 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-white/5"
                      style={{ animationDelay: `${i * 50 + 100}ms` }}
                    />
                    <div
                      className="mx-auto h-8 w-32 animate-pulse rounded-full bg-gray-200 dark:bg-white/5"
                      style={{ animationDelay: `${i * 50 + 200}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
