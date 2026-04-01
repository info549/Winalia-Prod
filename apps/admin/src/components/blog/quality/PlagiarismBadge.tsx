"use client";

import React from "react";
import { ShieldCheck, ShieldAlert, Loader2, RotateCcw, ExternalLink } from "lucide-react";
import type { PlagiarismResult } from "@/hooks/quality/usePlagiarismCheck";

interface PlagiarismBadgeProps {
  result: PlagiarismResult | null;
  loading: boolean;
  error: string | null;
  onCheck: () => void;
  onReset: () => void;
}

function scoreColor(score: number) {
  if (score >= 80) return { bg: "bg-success-100 dark:bg-success-500/20", text: "text-success-600 dark:text-success-400", ring: "ring-success-200 dark:ring-success-500/30" };
  if (score >= 50) return { bg: "bg-warning-100 dark:bg-warning-500/20", text: "text-warning-600 dark:text-warning-400", ring: "ring-warning-200 dark:ring-warning-500/30" };
  return { bg: "bg-error-100 dark:bg-error-500/20", text: "text-error-600 dark:text-error-400", ring: "ring-error-200 dark:ring-error-500/30" };
}

export default function PlagiarismBadge({ result, loading, error, onCheck, onReset }: PlagiarismBadgeProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Loader2 className="w-4 h-4 animate-spin" />
          Checking for plagiarism…
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-error-200 dark:border-error-800 bg-error-50 dark:bg-error-900/20 p-4">
        <p className="text-sm text-error-600 dark:text-error-400 mb-2">{error}</p>
        <button onClick={onCheck} className="text-xs font-medium text-error-600 dark:text-error-400 underline underline-offset-2">
          Retry
        </button>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Plagiarism Check</span>
          </div>
          <button
            onClick={onCheck}
            className="text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors"
          >
            Run Check
          </button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Scan content for potential duplicate text across the web.
        </p>
      </div>
    );
  }

  const c = scoreColor(result.score);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Header with score */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          {result.score >= 80 ? (
            <ShieldCheck className={`w-4 h-4 ${c.text}`} />
          ) : (
            <ShieldAlert className={`w-4 h-4 ${c.text}`} />
          )}
          <span className="text-sm font-medium text-gray-900 dark:text-white">Plagiarism Check</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ring-1 ${c.bg} ${c.text} ${c.ring}`}>
            {result.score}% Original
          </span>
          <button onClick={onReset} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" aria-label="Reset">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Matches */}
      {result.matches.length === 0 ? (
        <div className="px-4 py-3">
          <p className="text-xs text-success-600 dark:text-success-400">No plagiarism detected. Content appears original.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {result.matches.map((m, i) => (
            <div key={i} className="px-4 py-3">
              <p className="text-xs text-gray-900 dark:text-white font-medium mb-1 line-clamp-2">
                &ldquo;{m.text}&rdquo;
              </p>
              <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400">
                <span className={`font-medium ${m.similarity >= 70 ? "text-error-500" : "text-warning-500"}`}>
                  {m.similarity}% similar
                </span>
                <span>·</span>
                <a href={m.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-brand-500 hover:text-brand-600 truncate max-w-[200px]">
                  {m.sourceUrl.replace(/^https?:\/\//, '')}
                  <ExternalLink className="w-2.5 h-2.5 flex-shrink-0" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800/50">
        <p className="text-[11px] text-gray-400 dark:text-gray-500">
          Checked {new Date(result.checkedAt).toLocaleTimeString()} · Stub — connect to API for production use
        </p>
      </div>
    </div>
  );
}
