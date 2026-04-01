"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useBlogArticlesData } from "@/hooks/data/useBlogArticlesData";
import { GridWrapper } from "@/components/common/GridWrapper";
import { SkeletonStatGrid } from "@/components/common/SkeletonStatGrid";
import StatusPill from "@/components/blog/StatusPill";
import {
  FileText, Clock, CheckCircle, AlertCircle, Send, Edit3,
  Bell, ArrowRight, Loader2, PenLine, FolderOpen, TrendingUp,
} from "lucide-react";
import type { BlogArticleSummary } from "@/types";

const categoryLabels: Record<string, string> = {
  news: "News", guide: "Guide", update: "Update", esports: "Esports", community: "Community",
};

// Enhanced Status Card Component
function EnhancedStatusCard({
  icon: Icon,
  label,
  value,
  trend,
  sparkline,
  iconColor,
  iconBg,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  trend?: number;
  sparkline?: number[];
  iconColor: string;
  iconBg: string;
}) {
  const getColorFromClass = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'text-gray-600': '#4b5563',
      'text-gray-400': '#9ca3af',
      'text-warning-600': '#ea580c',
      'text-warning-400': '#fb923c',
      'text-orange-600': '#ea580c',
      'text-orange-400': '#fb923c',
      'text-success-600': '#16a34a',
      'text-success-400': '#4ade80',
    };
    return colorMap[colorClass] || '#8b5cf6';
  };

  const renderSparkline = (data: number[], colorClass: string) => {
    if (!data || data.length === 0) return null;
    
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const barWidth = 100 / data.length;
    const barGap = barWidth * 0.2;
    const actualBarWidth = barWidth - barGap;
    const baseColor = getColorFromClass(colorClass);

    return (
      <svg className="w-full h-10 mt-3" viewBox="0 0 100 100" preserveAspectRatio="none">
        {data.map((val, index) => {
          const barHeight = ((val - min) / range) * 85;
          const x = index * barWidth + barGap / 2;
          const y = 100 - barHeight - 5;
          const positionOpacity = 0.5 + (index / data.length) * 0.5;
          
          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={actualBarWidth}
              height={barHeight}
              fill={baseColor}
              opacity={positionOpacity}
              rx="1.5"
              className="transition-all duration-300"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} group-hover:scale-110 transition-transform`}>
              <Icon className={`h-5 w-5 ${iconColor}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
            </div>
          </div>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <span className={`text-xs font-medium ${trend >= 0 ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'}`}>
                {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">vs last period</span>
            </div>
          )}
        </div>
      </div>
      {sparkline && sparkline.length > 0 && renderSparkline(sparkline, iconColor)}
    </div>
  );
}

export default function JournalistDashboardPage() {
  const { user } = useAuth();

  const { articles, loading } = useBlogArticlesData({
    myAuthorId: user?.id,
  });

  const myArticles = articles.filter((a) => a.authorId === user?.id);
  const drafts = myArticles.filter((a) => a.status === "draft");
  const pendingReview = myArticles.filter((a) => a.status === "pending_review");
  const revisionRequired = myArticles.filter((a) => a.status === "revision_required");
  const published = myArticles.filter((a) => a.status === "published");

  // Enhanced stats with trends and sparklines
  const enhancedStats = React.useMemo(() => ({
    drafts: drafts.length,
    draftsTrend: -3.2,
    draftsSparkline: [12, 11, 13, 12, 11, 10, 9],
    pendingReview: pendingReview.length,
    pendingTrend: 8.5,
    pendingSparkline: [3, 4, 3, 5, 6, 5, 7],
    revisionRequired: revisionRequired.length,
    revisionTrend: -12.3,
    revisionSparkline: [8, 7, 6, 5, 4, 3, 2],
    published: published.length,
    publishedTrend: 18.9,
    publishedSparkline: [15, 16, 17, 18, 20, 22, 25],
  }), [drafts.length, pendingReview.length, revisionRequired.length, published.length]);

  // Mock notifications for the journalist
  const mockNotifications = [
    { id: "n1", message: "Your article was approved by an admin.", time: "2h ago", read: false },
    { id: "n2", message: "Revision requested on \"Getting Started Guide\".", time: "5h ago", read: false },
    { id: "n3", message: "\"Platform Update v2.5\" has been published.", time: "1d ago", read: true },
  ];

  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 text-white">
          <PenLine className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Articles</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Welcome back, {user?.name ?? "Journalist"}
          </p>
        </div>
      </div>

      {loading ? (
        <JournalistSkeleton />
      ) : (
        <>
          {/* Enhanced Status cards */}
          <GridWrapper preset="stats" className="mb-6">
            <EnhancedStatusCard
              label="My Drafts"
              value={enhancedStats.drafts}
              icon={FileText}
              trend={enhancedStats.draftsTrend}
              sparkline={enhancedStats.draftsSparkline}
              iconColor="text-gray-600 dark:text-gray-400"
              iconBg="bg-gray-100 dark:bg-gray-500/20"
            />
            <EnhancedStatusCard
              label="Pending Review"
              value={enhancedStats.pendingReview}
              icon={Clock}
              trend={enhancedStats.pendingTrend}
              sparkline={enhancedStats.pendingSparkline}
              iconColor="text-warning-600 dark:text-warning-400"
              iconBg="bg-warning-100 dark:bg-warning-500/20"
            />
            <EnhancedStatusCard
              label="Revisions Needed"
              value={enhancedStats.revisionRequired}
              icon={AlertCircle}
              trend={enhancedStats.revisionTrend}
              sparkline={enhancedStats.revisionSparkline}
              iconColor="text-orange-600 dark:text-orange-400"
              iconBg="bg-orange-100 dark:bg-orange-500/20"
            />
            <EnhancedStatusCard
              label="Published"
              value={enhancedStats.published}
              icon={CheckCircle}
              trend={enhancedStats.publishedTrend}
              sparkline={enhancedStats.publishedSparkline}
              iconColor="text-success-600 dark:text-success-400"
              iconBg="bg-success-100 dark:bg-success-500/20"
            />
          </GridWrapper>

          {/* Two-column: Drafts table + Notifications */}
          <GridWrapper preset="halves" gap="lg" className="mb-6">
            {/* Latest drafts */}
            <DraftsTable drafts={drafts} revisions={revisionRequired} />

            {/* Notifications summary */}
            <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-brand-500" />
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-error-100 text-error-600 dark:bg-error-500/20 dark:text-error-400">
                      {unreadCount}
                    </span>
                  )}
                </div>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {mockNotifications.map((n) => (
                  <div key={n.id} className={`px-5 py-3 ${!n.read ? "bg-brand-50/50 dark:bg-brand-500/5" : ""}`}>
                    <div className="flex items-start gap-2">
                      {!n.read && <span className="mt-1.5 w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />}
                      <div className={!n.read ? "" : "pl-4"}>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{n.message}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GridWrapper>

          {/* Recently published */}
          {published.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recently Published</h3>
                <Link href="/blog?status=published" className="text-xs font-medium text-brand-500 hover:text-brand-600 inline-flex items-center gap-1">
                  View all <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {published.slice(0, 5).map((article) => (
                  <div key={article.id} className="flex items-center justify-between px-5 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{article.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Published {new Date(article.publishedAt!).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        <span className="inline-flex items-center gap-1 ml-2">
                          <FolderOpen className="w-3 h-3" />
                          {categoryLabels[article.category] ?? article.category}
                        </span>
                      </p>
                    </div>
                    <StatusPill status={article.status} className="ml-3 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ── Sub-components ─────────────────────────────────────────────────── */

function StatusCard({ label, value, icon: Icon, color, href }: {
  label: string; value: number; icon: typeof FileText; color: string; href?: string;
}) {
  const inner = (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 hover:shadow-sm transition-shadow">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        </div>
      </div>
    </div>
  );
  if (href) return <Link href={href}>{inner}</Link>;
  return inner;
}

function DraftsTable({ drafts, revisions }: { drafts: BlogArticleSummary[]; revisions: BlogArticleSummary[] }) {
  const items = [...revisions, ...drafts].slice(0, 6);

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Edit3 className="w-4 h-4 text-gray-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Work in Progress</h3>
        </div>
        <Link href="/blog?status=draft" className="text-xs font-medium text-brand-500 hover:text-brand-600 inline-flex items-center gap-1">
          View all <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <Send className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No drafts yet. Start writing!</p>
          <Link href="/blog" className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-brand-500 hover:text-brand-600">
            Create Article <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {items.map((article) => (
            <div key={article.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{article.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Updated {new Date(article.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  <span className="inline-flex items-center gap-1 ml-2">
                    <FolderOpen className="w-3 h-3" />
                    {categoryLabels[article.category] ?? article.category}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                <StatusPill status={article.status} />
                <Link
                  href={`/blog`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-500/10 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function JournalistSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <SkeletonStatGrid count={4} preset="stats" />

      <GridWrapper preset="halves" gap="lg">
        {[1, 2].map((i) => (
          <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-3">
            <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
            {[1, 2, 3].map((j) => (
              <div key={j} className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <div className="h-3.5 w-44 rounded bg-gray-200 dark:bg-gray-700" />
                  <div className="h-3 w-24 rounded bg-gray-100 dark:bg-gray-800" />
                </div>
                <div className="h-5 w-16 rounded-full bg-gray-100 dark:bg-gray-800" />
              </div>
            ))}
          </div>
        ))}
      </GridWrapper>
    </div>
  );
}