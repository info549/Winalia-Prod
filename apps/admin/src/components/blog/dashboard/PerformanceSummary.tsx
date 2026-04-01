"use client";

import React from "react";
import { Eye, MousePointerClick, Clock, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Metric {
  label: string;
  value: string;
  change: number; // percentage
  icon: typeof Eye;
  color: string;
}

const mockMetrics: Metric[] = [
  { label: "Total Views", value: "24.8K", change: 12.3, icon: Eye, color: "text-brand-500 bg-brand-100 dark:bg-brand-500/20" },
  { label: "Avg. Read Time", value: "4m 32s", change: -2.1, icon: Clock, color: "text-blue-light-500 bg-blue-light-100 dark:bg-blue-light-500/20" },
  { label: "Click-Through Rate", value: "3.7%", change: 0.8, icon: MousePointerClick, color: "text-success-500 bg-success-100 dark:bg-success-500/20" },
  { label: "Engagement Rate", value: "18.2%", change: 5.4, icon: TrendingUp, color: "text-warning-500 bg-warning-100 dark:bg-warning-500/20" },
];

function TrendBadge({ change }: { change: number }) {
  if (change === 0) {
    return (
      <span className="inline-flex items-center gap-0.5 text-xs text-gray-400">
        <Minus className="w-3 h-3" /> 0%
      </span>
    );
  }
  const positive = change > 0;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${positive ? "text-success-600 dark:text-success-400" : "text-error-600 dark:text-error-400"}`}>
      {positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {positive ? "+" : ""}{change}%
    </span>
  );
}

export default function PerformanceSummary() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Performance Summary</h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-medium">
          Mock Data
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {mockMetrics.map((m) => (
          <div key={m.label} className="flex items-start gap-3">
            <div className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${m.color}`}>
              <m.icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{m.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{m.label}</p>
              <TrendBadge change={m.change} />
            </div>
          </div>
        ))}
      </div>

      {/* Mini sparkline row (mock) */}
      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Views — Last 7 days</p>
        <div className="flex items-end gap-1 h-10">
          {[65, 42, 78, 55, 90, 68, 85].map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-brand-400/60 dark:bg-brand-500/40 transition-all"
              style={{ height: `${v}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1 text-[9px] text-gray-400 dark:text-gray-500">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </div>
    </div>
  );
}
