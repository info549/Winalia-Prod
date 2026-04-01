import React from 'react';

interface PageLoaderProps {
  /** Number of skeleton rows to show (default 3) */
  rows?: number;
  /** Optional message below the spinner */
  message?: string;
}

export function PageLoader({ rows = 3, message = 'Loading data…' }: PageLoaderProps) {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Stat cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-2xl bg-gray-200 dark:bg-gray-800"
          />
        ))}
      </div>

      {/* Table skeleton */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
        {/* Search bar skeleton */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="h-10 w-64 rounded-lg bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* Row skeletons */}
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-4">
              <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-800" />
                <div className="h-3 w-1/5 rounded bg-gray-100 dark:bg-gray-800/60" />
              </div>
              <div className="h-6 w-16 rounded-full bg-gray-200 dark:bg-gray-800" />
            </div>
          ))}
        </div>
      </div>

      {/* Loading message */}
      <p className="text-center text-sm text-gray-400 dark:text-gray-500">
        {message}
      </p>
    </div>
  );
}
