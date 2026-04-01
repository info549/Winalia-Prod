import React from 'react';

interface SkeletonModalProps {
  /** Modal width preset (default 'md') */
  size?: 'sm' | 'md' | 'lg';
  /** Number of content block rows (default 4) */
  rows?: number;
  /** Show a footer with button placeholders (default true) */
  showFooter?: boolean;
}

export function SkeletonModal({
  size = 'md',
  rows = 4,
  showFooter = true,
}: SkeletonModalProps) {
  const sizeClasses = {
    sm: 'sm:max-w-md',
    md: 'sm:max-w-2xl',
    lg: 'sm:max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-[999999] overflow-y-auto">
      <div className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-overlay/50" aria-hidden="true" />

        {/* Modal skeleton */}
        <div
          className={`relative w-full w-[calc(100%-2rem)] mx-auto ${sizeClasses[size]} rounded-t-2xl sm:rounded-2xl bg-surface shadow-2xl border border-border-color animate-pulse`}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-4 py-4 sm:p-5 lg:p-6 border-b border-border-color">
            <div className="flex-1 space-y-2">
              <div className="h-5 w-40 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-3 w-56 rounded bg-gray-100 dark:bg-gray-800" />
            </div>
            <div className="h-9 w-9 rounded-lg bg-gray-200 dark:bg-gray-700 shrink-0" />
          </div>

          {/* Body */}
          <div className="px-4 py-4 sm:p-5 lg:p-6 space-y-5">
            {/* Info block with avatar */}
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-3 w-1/4 rounded bg-gray-100 dark:bg-gray-800" />
              </div>
            </div>

            {/* Detail rows */}
            <div className="space-y-4">
              {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="h-3 w-24 rounded bg-gray-100 dark:bg-gray-800" />
                  <div
                    className="h-4 rounded bg-gray-200 dark:bg-gray-700"
                    style={{ width: `${80 + Math.random() * 60}px` }}
                  />
                </div>
              ))}
            </div>

            {/* Text area placeholder */}
            <div className="h-20 w-full rounded-lg bg-gray-100 dark:bg-gray-800" />
          </div>

          {/* Footer */}
          {showFooter && (
            <div className="flex items-center justify-end gap-3 px-4 py-3 sm:p-5 lg:p-6 border-t border-border-color">
              <div className="h-9 w-20 rounded-lg bg-gray-200 dark:bg-gray-700" />
              <div className="h-9 w-24 rounded-lg bg-gray-300 dark:bg-gray-600" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
