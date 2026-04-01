"use client";

import React from "react";
import { BookOpen, Lightbulb } from "lucide-react";
import type { ReadabilityResult } from "@/hooks/quality/useReadabilityScore";

interface ReadabilityGaugeProps {
  result: ReadabilityResult | null;
}

const colorMap = {
  success: { arc: "#22c55e", bg: "bg-success-50 dark:bg-success-500/10", text: "text-success-600 dark:text-success-400" },
  warning: { arc: "#f59e0b", bg: "bg-warning-50 dark:bg-warning-500/10", text: "text-warning-600 dark:text-warning-400" },
  error:   { arc: "#ef4444", bg: "bg-error-50 dark:bg-error-500/10", text: "text-error-600 dark:text-error-400" },
};

export default function ReadabilityGauge({ result }: ReadabilityGaugeProps) {
  if (!result) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Readability</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Add at least 30 characters of content to see the readability score.
        </p>
      </div>
    );
  }

  const c = colorMap[result.color];
  const pct = result.score / 100;
  // SVG arc: 180° gauge
  const radius = 40;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <BookOpen className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-900 dark:text-white">Readability</span>
      </div>

      {/* Gauge */}
      <div className="flex flex-col items-center py-4 px-4">
        <svg width="120" height="68" viewBox="0 0 120 68" className="mb-1">
          {/* Background arc */}
          <path
            d="M 10 60 A 40 40 0 0 1 110 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* Score arc */}
          <path
            d="M 10 60 A 40 40 0 0 1 110 60"
            fill="none"
            stroke={c.arc}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
          {/* Score text */}
          <text x="60" y="55" textAnchor="middle" className="text-xl font-bold fill-gray-900 dark:fill-white" fontSize="22">
            {result.score}
          </text>
        </svg>

        <p className={`text-xs font-medium ${c.text} text-center`}>{result.grade}</p>

        {/* Stats row */}
        <div className="flex items-center gap-4 mt-3 text-[11px] text-gray-500 dark:text-gray-400">
          <span>{result.stats.words} words</span>
          <span>{result.stats.sentences} sentences</span>
          <span>{result.stats.avgWordsPerSentence} w/s</span>
        </div>
      </div>

      {/* Suggestions */}
      {result.suggestions.length > 0 && (
        <div className="px-4 pb-4 space-y-1.5">
          {result.suggestions.map((tip, i) => (
            <div key={i} className={`flex items-start gap-2 rounded-lg px-3 py-2 ${c.bg}`}>
              <Lightbulb className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${c.text}`} />
              <p className="text-xs text-gray-700 dark:text-gray-300">{tip}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
