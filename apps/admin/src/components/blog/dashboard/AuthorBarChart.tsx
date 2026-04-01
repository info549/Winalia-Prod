"use client";

import React from "react";

interface AuthorStat {
  name: string;
  count: number;
}

interface AuthorBarChartProps {
  authors: AuthorStat[];
  title?: string;
}

export default function AuthorBarChart({ authors, title = "Articles per Journalist" }: AuthorBarChartProps) {
  const sorted = [...authors].sort((a, b) => b.count - a.count);
  const max = sorted[0]?.count ?? 1;

  if (sorted.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No data available.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <div className="space-y-3">
        {sorted.map((author) => {
          const pct = Math.max(4, (author.count / max) * 100);
          return (
            <div key={author.name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate max-w-[60%]">{author.name}</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{author.count}</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
