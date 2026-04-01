"use client";

import React from "react";
import Link from "next/link";
import { Clock, ArrowRight, User } from "lucide-react";
import StatusPill from "@/components/blog/StatusPill";
import type { BlogArticleSummary } from "@/types";

interface PendingReviewListProps {
  articles: BlogArticleSummary[];
  /** Max items to show (default 5) */
  limit?: number;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function PendingReviewList({ articles, limit = 5 }: PendingReviewListProps) {
  const pending = articles
    .filter((a) => a.status === "pending_review")
    .sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime())
    .slice(0, limit);

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-warning-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Pending Review</h3>
          {pending.length > 0 && (
            <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-warning-100 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400">
              {pending.length}
            </span>
          )}
        </div>
        <Link
          href="/blog/review"
          className="text-xs font-medium text-brand-500 hover:text-brand-600 inline-flex items-center gap-1 transition-colors"
        >
          View all <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {pending.length === 0 ? (
        <div className="px-5 py-8 text-center text-sm text-gray-400 dark:text-gray-500">
          No articles awaiting review.
        </div>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {pending.map((article) => (
            <div key={article.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{article.title}</p>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                  <span className="inline-flex items-center gap-1"><User className="w-3 h-3" />{article.authorName}</span>
                  <span>&middot;</span>
                  <span>{timeAgo(article.updatedAt)}</span>
                </div>
              </div>
              <StatusPill status={article.status} className="ml-3 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
