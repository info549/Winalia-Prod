"use client";

import React from "react";
import { Type, Zap, Smile, Frown, Meh, Lightbulb } from "lucide-react";
import type { HeadlineResult } from "@/hooks/quality/useHeadlineAnalyzer";

interface HeadlineAnalyzerProps {
  result: HeadlineResult | null;
}

const colorMap = {
  success: { badge: "bg-success-100 text-success-600 dark:bg-success-500/20 dark:text-success-400", bar: "bg-success-500" },
  warning: { badge: "bg-warning-100 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400", bar: "bg-warning-500" },
  error:   { badge: "bg-error-100 text-error-600 dark:bg-error-500/20 dark:text-error-400", bar: "bg-error-500" },
};

const sentimentIcon = {
  positive: { Icon: Smile, label: "Positive", cls: "text-success-500" },
  negative: { Icon: Frown, label: "Negative", cls: "text-error-500" },
  neutral:  { Icon: Meh, label: "Neutral", cls: "text-gray-400" },
};

export default function HeadlineAnalyzer({ result }: HeadlineAnalyzerProps) {
  if (!result) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <div className="flex items-center gap-2 mb-1">
          <Type className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Headline Analyzer</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Enter a title to analyze its effectiveness.
        </p>
      </div>
    );
  }

  const c = colorMap[result.color];
  const s = sentimentIcon[result.sentiment];

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">Headline Analyzer</span>
        </div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${c.badge}`}>
          {result.score}/100
        </span>
      </div>

      {/* Score bar */}
      <div className="px-4 pt-3">
        <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div className={`h-full rounded-full ${c.bar} transition-all duration-500`} style={{ width: `${result.score}%` }} />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3 px-4 py-3">
        <StatCell label="Words" value={String(result.wordCount)} />
        <StatCell label="Characters" value={String(result.charCount)} />
        <StatCell label="Power Words" value={String(result.powerWordCount)} />
      </div>

      {/* Sentiment + power words */}
      <div className="px-4 pb-3 space-y-2">
        <div className="flex items-center gap-2">
          <s.Icon className={`w-3.5 h-3.5 ${s.cls}`} />
          <span className="text-xs text-gray-700 dark:text-gray-300">
            Sentiment: <span className="font-medium">{s.label}</span>
          </span>
        </div>

        {result.powerWordsFound.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <Zap className="w-3 h-3 text-warning-400" />
            {result.powerWordsFound.map((w) => (
              <span key={w} className="px-1.5 py-0.5 rounded text-[11px] font-medium bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-400">
                {w}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tips */}
      {result.tips.length > 0 && (
        <div className="px-4 pb-4 space-y-1.5">
          {result.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-800/50">
              <Lightbulb className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-brand-400" />
              <p className="text-xs text-gray-700 dark:text-gray-300">{tip}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-lg font-bold text-gray-900 dark:text-white">{value}</p>
      <p className="text-[11px] text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}
