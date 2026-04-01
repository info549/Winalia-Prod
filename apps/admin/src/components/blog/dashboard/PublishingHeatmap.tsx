"use client";

import React, { useMemo } from "react";
import type { BlogArticleSummary } from "@/types";

interface PublishingHeatmapProps {
  articles: BlogArticleSummary[];
  title?: string;
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getWeeksGrid(articles: BlogArticleSummary[], weeksBack = 12) {
  const now = new Date();
  const grid: number[][] = [];

  // Build a map of date → count from publishedAt
  const countMap = new Map<string, number>();
  articles.forEach((a) => {
    if (a.publishedAt) {
      const key = a.publishedAt.slice(0, 10); // YYYY-MM-DD
      countMap.set(key, (countMap.get(key) ?? 0) + 1);
    }
    // Also count createdAt for drafts/pending
    const cKey = a.createdAt.slice(0, 10);
    countMap.set(cKey, (countMap.get(cKey) ?? 0) + 1);
  });

  // Build grid: weeksBack columns × 7 rows
  for (let w = weeksBack - 1; w >= 0; w--) {
    const col: number[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(now);
      date.setDate(date.getDate() - w * 7 - (6 - d));
      const key = date.toISOString().slice(0, 10);
      col.push(countMap.get(key) ?? 0);
    }
    grid.push(col);
  }

  return grid;
}

function intensityClass(count: number): string {
  if (count === 0) return "bg-gray-100 dark:bg-gray-800";
  if (count === 1) return "bg-brand-200 dark:bg-brand-900/40";
  if (count === 2) return "bg-brand-400 dark:bg-brand-700/60";
  return "bg-brand-600 dark:bg-brand-500";
}

export default function PublishingHeatmap({ articles, title = "Publishing Activity" }: PublishingHeatmapProps) {
  const grid = useMemo(() => getWeeksGrid(articles), [articles]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>

      <div className="flex gap-1">
        {/* Day labels */}
        <div className="flex flex-col gap-1 pr-1">
          {DAY_LABELS.map((d, i) => (
            <div key={d} className="h-3 flex items-center">
              {i % 2 === 0 ? (
                <span className="text-[9px] text-gray-400 dark:text-gray-500 leading-none">{d}</span>
              ) : null}
            </div>
          ))}
        </div>

        {/* Weeks */}
        {grid.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((count, di) => (
              <div
                key={di}
                className={`w-3 h-3 rounded-sm ${intensityClass(count)} transition-colors`}
                title={`${count} article${count !== 1 ? "s" : ""}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 text-[10px] text-gray-400 dark:text-gray-500">
        <span>Less</span>
        <div className="flex gap-0.5">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className={`w-3 h-3 rounded-sm ${intensityClass(n)}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
