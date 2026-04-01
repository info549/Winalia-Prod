"use client";

import React from 'react';
import { getStatusDotColor, getStatusLabel } from '@/lib/blog/statusUtils';
import type { ArticleStatusHistory } from '@/types';

interface StatusTimelineProps {
  history: ArticleStatusHistory[];
}

export default function StatusTimeline({ history }: StatusTimelineProps) {
  if (history.length === 0) {
    return (
      <p className="text-sm text-gray-400 dark:text-gray-500 italic py-4">
        No status history available.
      </p>
    );
  }

  // Show newest first
  const sorted = [...history].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[7px] top-3 bottom-3 w-px bg-gray-200 dark:bg-gray-700" />

      <ul className="space-y-4" role="list" aria-label="Status history timeline">
        {sorted.map((entry, idx) => (
          <li key={entry.id} className="relative flex gap-3">
            {/* Dot */}
            <div className="relative z-10 flex-shrink-0 mt-1.5">
              <div
                className={`w-[15px] h-[15px] rounded-full border-2 border-white dark:border-gray-900 ${getStatusDotColor(entry.toStatus)}`}
              />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1 pb-1">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {getStatusLabel(entry.toStatus)}
                </span>
                {entry.fromStatus && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    from {getStatusLabel(entry.fromStatus)}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                <span className="font-medium text-gray-600 dark:text-gray-300">
                  {entry.userName}
                </span>
                {' · '}
                {new Date(entry.timestamp).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>

              {entry.note && (
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-lg px-3 py-2 border border-gray-100 dark:border-gray-800">
                  {entry.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
