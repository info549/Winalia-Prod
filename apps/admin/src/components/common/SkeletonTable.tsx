import React from 'react';

interface SkeletonTableProps {
  /** Number of skeleton rows (default 5) */
  rows?: number;
  /** Number of columns (default 5) */
  columns?: number;
  /** Show a search/filter bar above the table (default true) */
  showToolbar?: boolean;
  /** Show an avatar circle in the first column (default true) */
  showAvatar?: boolean;
  /** Additional CSS classes on the wrapper */
  className?: string;
}

export function SkeletonTable({
  rows = 5,
  columns = 5,
  showToolbar = true,
  showAvatar = true,
  className = '',
}: SkeletonTableProps) {
  return (
    <div
      className={`rounded-2xl border border-border-color bg-surface overflow-hidden animate-pulse ${className}`}
    >
      {/* Toolbar skeleton */}
      {showToolbar && (
        <div className="flex items-center gap-3 p-4 border-b border-border-color">
          <div className="h-10 w-56 rounded-lg bg-gray-200 dark:bg-gray-700" />
          <div className="h-10 w-28 rounded-lg bg-gray-100 dark:bg-gray-800" />
        </div>
      )}

      {/* Header row */}
      <div className="hidden sm:flex items-center gap-4 px-4 lg:px-6 py-3 bg-surface-alt border-b border-border-color">
        {Array.from({ length: columns }).map((_, i) => (
          <div
            key={`h-${i}`}
            className="h-3 rounded bg-gray-200 dark:bg-gray-700"
            style={{ width: i === 0 ? '20%' : `${60 / (columns - 1)}%` }}
          />
        ))}
      </div>

      {/* Body rows */}
      <div className="divide-y divide-border-color">
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <div
            key={rowIdx}
            className="flex items-center gap-4 px-4 lg:px-6 py-3 sm:py-4"
          >
            {showAvatar && (
              <div className="h-9 w-9 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0" />
            )}
            {Array.from({ length: columns }).map((_, colIdx) => {
              if (colIdx === 0) {
                return (
                  <div key={colIdx} className="flex-1 space-y-1.5 min-w-0">
                    <div className="h-4 w-2/5 rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-3 w-1/4 rounded bg-gray-100 dark:bg-gray-800" />
                  </div>
                );
              }
              if (colIdx === columns - 1) {
                return (
                  <div
                    key={colIdx}
                    className="h-6 w-16 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0"
                  />
                );
              }
              return (
                <div
                  key={colIdx}
                  className="h-4 rounded bg-gray-100 dark:bg-gray-800 hidden sm:block"
                  style={{ width: `${8 + Math.random() * 6}%` }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
