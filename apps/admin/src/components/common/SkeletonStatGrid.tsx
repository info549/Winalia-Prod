import React from 'react';
import type { GridPreset } from './GridWrapper';
import { GridWrapper } from './GridWrapper';

interface SkeletonStatGridProps {
  /** Number of stat cards to render (default 4) */
  count?: number;
  /** Grid preset — matches GridWrapper presets (default 'stats') */
  preset?: GridPreset;
  /** Show a trend line placeholder below the value */
  showTrend?: boolean;
}

function SkeletonStatCard({ showTrend }: { showTrend?: boolean }) {
  return (
    <div className="rounded-xl border border-border-color bg-surface p-4 sm:p-5 lg:p-6 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-3">
          {/* Label */}
          <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-700" />
          {/* Value */}
          <div className="h-8 w-24 rounded bg-gray-200 dark:bg-gray-700" />
          {/* Trend */}
          {showTrend && (
            <div className="h-3 w-28 rounded bg-gray-100 dark:bg-gray-800" />
          )}
        </div>
        {/* Icon */}
        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
}

export function SkeletonStatGrid({
  count = 4,
  preset = 'stats',
  showTrend = false,
}: SkeletonStatGridProps) {
  return (
    <GridWrapper preset={preset}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonStatCard key={i} showTrend={showTrend} />
      ))}
    </GridWrapper>
  );
}
