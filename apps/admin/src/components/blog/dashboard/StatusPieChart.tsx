"use client";

import React from "react";

interface Segment {
  label: string;
  value: number;
  color: string;
}

interface StatusPieChartProps {
  segments: Segment[];
  title?: string;
}

export default function StatusPieChart({ segments, title = "Articles by Status" }: StatusPieChartProps) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  if (total === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No data available.</p>
      </div>
    );
  }

  // Build conic-gradient stops
  let cumulative = 0;
  const stops = segments
    .filter((s) => s.value > 0)
    .map((seg) => {
      const start = cumulative;
      cumulative += (seg.value / total) * 100;
      return `${seg.color} ${start}% ${cumulative}%`;
    })
    .join(", ");

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>

      <div className="flex items-center gap-6">
        {/* Donut */}
        <div className="relative flex-shrink-0">
          <div
            className="w-28 h-28 rounded-full"
            style={{ background: `conic-gradient(${stops})` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
              <span className="text-lg font-bold text-gray-900 dark:text-white">{total}</span>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2">
          {segments.filter((s) => s.value > 0).map((seg) => (
            <div key={seg.label} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: seg.color }} />
                <span className="text-gray-600 dark:text-gray-400">{seg.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900 dark:text-white">{seg.value}</span>
                <span className="text-xs text-gray-400 w-10 text-right">{((seg.value / total) * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
