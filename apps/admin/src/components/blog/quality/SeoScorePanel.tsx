"use client";

import React from "react";
import { Search, CheckCircle, XCircle, Lightbulb } from "lucide-react";
import type { SeoResult } from "@/hooks/quality/useSeoScore";

interface SeoScorePanelProps {
  result: SeoResult | null;
}

const colorMap = {
  success: { badge: "bg-success-100 text-success-600 dark:bg-success-500/20 dark:text-success-400", bar: "bg-success-500" },
  warning: { badge: "bg-warning-100 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400", bar: "bg-warning-500" },
  error:   { badge: "bg-error-100 text-error-600 dark:bg-error-500/20 dark:text-error-400", bar: "bg-error-500" },
};

export default function SeoScorePanel({ result }: SeoScorePanelProps) {
  if (!result) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <div className="flex items-center gap-2 mb-1">
          <Search className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">SEO Score</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Add a title and content to see the SEO analysis.
        </p>
      </div>
    );
  }

  const c = colorMap[result.color];
  const passedCount = result.checks.filter((ch) => ch.passed).length;

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">SEO Score</span>
        </div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${c.badge}`}>
          {result.score}/100
        </span>
      </div>

      {/* Progress bar */}
      <div className="px-4 pt-3">
        <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div
            className={`h-full rounded-full ${c.bar} transition-all duration-500`}
            style={{ width: `${result.score}%` }}
          />
        </div>
        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
          {passedCount}/{result.checks.length} checks passed
        </p>
      </div>

      {/* Checks */}
      <div className="px-4 py-3 space-y-2">
        {result.checks.map((check) => (
          <div key={check.id} className="group">
            <div className="flex items-center gap-2">
              {check.passed ? (
                <CheckCircle className="w-3.5 h-3.5 text-success-500 flex-shrink-0" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-error-400 flex-shrink-0" />
              )}
              <span className={`text-xs ${check.passed ? "text-gray-700 dark:text-gray-300" : "text-gray-900 dark:text-white font-medium"}`}>
                {check.label}
              </span>
            </div>
            {!check.passed && (
              <div className="ml-5.5 mt-1 flex items-start gap-1.5 pl-[22px]">
                <Lightbulb className="w-3 h-3 text-warning-400 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-gray-500 dark:text-gray-400">{check.tip}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
