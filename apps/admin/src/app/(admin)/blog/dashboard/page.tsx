"use client";

import React, { useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { useBlogArticlesData } from "@/hooks/data/useBlogArticlesData";
import { useArticleWorkflow } from "@/hooks/actions/useArticleWorkflow";
import { GridWrapper } from "@/components/common/GridWrapper";
import { SkeletonStatGrid } from "@/components/common/SkeletonStatGrid";
import { FileText, Clock, CheckCircle, Archive, CalendarClock, BarChart3, FolderOpen, TrendingUp, Users } from "lucide-react";
import { StatusPieChart, AuthorBarChart, PublishingHeatmap, PendingReviewList, PerformanceSummary } from "@/components/blog/dashboard";
import ScheduleQueue from "@/components/blog/ScheduleQueue";
import StatusPill from "@/components/blog/StatusPill";
import ContentPerformanceChart from "@/components/blog/analytics/ContentPerformanceChart";
import AuthorAnalytics from "@/components/blog/analytics/AuthorAnalytics";
import EngagementMetrics from "@/components/blog/analytics/EngagementMetrics";

const categoryLabels: Record<string, string> = {
  news: "News", guide: "Guide", update: "Update", esports: "Esports", community: "Community",
};

function getScheduledCount(articles: { scheduledPublishAt?: string; status: string }[]) {
  return articles.filter((a) => a.scheduledPublishAt && a.status === "approved").length;
}

// Enhanced Stat Card Component
function EnhancedStatCard({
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
  value: number | string;
  trend?: number;
  sparkline?: number[];
  iconColor: string;
  iconBg: string;
}) {
  const getColorFromClass = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'text-brand-600': '#8b5cf6',
      'text-brand-400': '#a78bfa',
      'text-success-600': '#16a34a',
      'text-success-400': '#4ade80',
      'text-warning-600': '#ea580c',
      'text-warning-400': '#fb923c',
      'text-blue-600': '#2563eb',
      'text-blue-400': '#60a5fa',
      'text-gray-600': '#4b5563',
      'text-gray-400': '#9ca3af',
      'text-purple-600': '#9333ea',
      'text-purple-400': '#c084fc',
      'text-emerald-600': '#059669',
      'text-emerald-400': '#34d399',
      'text-orange-600': '#ea580c',
      'text-orange-400': '#fb923c',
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

export default function BlogDashboardPage() {
  const { user } = useAuth();
  const isJournalist = user?.role === "journalist";
  const isAdmin = user?.role === "admin" || user?.role === "management";

  const { articles, filteredArticles, dispatch, loading, stats } = useBlogArticlesData({
    myAuthorId: isJournalist ? user?.id : undefined,
  });

  const workflow = useArticleWorkflow({
    articles, dispatch,
    currentUserId: user?.id ?? "",
    currentUserName: user?.name ?? "",
    currentUserRole: user?.role ?? "",
  });

  const scheduledCount = getScheduledCount(articles);

  // Calculate enhanced stats with trends
  const enhancedDashboardStats = React.useMemo(() => ({
    totalArticles: stats.total,
    totalTrend: 8.3,
    totalSparkline: [145, 152, 148, 160, 165, 172, 180],
    drafts: stats.drafts,
    draftsTrend: -5.2,
    draftsSparkline: [28, 26, 30, 27, 25, 24, 23],
    pendingReview: stats.pendingReview,
    pendingTrend: 12.4,
    pendingSparkline: [8, 10, 9, 12, 14, 13, 15],
    published: stats.published,
    publishedTrend: 15.7,
    publishedSparkline: [42, 44, 43, 46, 48, 49, 52],
    archived: stats.archived,
    archivedTrend: -8.1,
    archivedSparkline: [45, 43, 42, 40, 38, 37, 35],
    scheduled: scheduledCount,
    scheduledTrend: 0,
    scheduledSparkline: [3, 4, 3, 5, 4, 5, 6],
  }), [stats, scheduledCount]);

  // Pie chart segments
  const pieSegments = useMemo(() => [
    { label: "Draft", value: stats.drafts, color: "#6B7280" },
    { label: "Pending Review", value: stats.pendingReview, color: "#F59E0B" },
    { label: "Approved", value: articles.filter((a) => a.status === "approved").length, color: "#3B82F6" },
    { label: "Published", value: stats.published, color: "#22C55E" },
    { label: "Rejected", value: articles.filter((a) => a.status === "rejected").length, color: "#EF4444" },
    { label: "Archived", value: stats.archived, color: "#8B5CF6" },
    { label: "Revision Req.", value: articles.filter((a) => a.status === "revision_required").length, color: "#F97316" },
  ], [stats, articles]);

  // Bar chart data — articles per author
  const authorStats = useMemo(() => {
    const map = new Map<string, number>();
    articles.forEach((a) => map.set(a.authorName, (map.get(a.authorName) ?? 0) + 1));
    return Array.from(map, ([name, count]) => ({ name, count }));
  }, [articles]);

  const recentArticles = filteredArticles.slice(0, 5);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 text-white">
          <BarChart3 className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {isJournalist ? "Overview of your articles" : "Overview of all blog content"}
          </p>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* Enhanced Stat cards row */}
          <GridWrapper preset="stats" className="mb-6">
            <EnhancedStatCard
              icon={FileText}
              label="Total Articles"
              value={enhancedDashboardStats.totalArticles}
              trend={enhancedDashboardStats.totalTrend}
              sparkline={enhancedDashboardStats.totalSparkline}
              iconColor="text-brand-600 dark:text-brand-400"
              iconBg="bg-brand-100 dark:bg-brand-500/20"
            />
            <EnhancedStatCard
              icon={Clock}
              label="Drafts"
              value={enhancedDashboardStats.drafts}
              trend={enhancedDashboardStats.draftsTrend}
              sparkline={enhancedDashboardStats.draftsSparkline}
              iconColor="text-gray-600 dark:text-gray-400"
              iconBg="bg-gray-100 dark:bg-gray-500/20"
            />
            <EnhancedStatCard
              icon={Clock}
              label="Pending Review"
              value={enhancedDashboardStats.pendingReview}
              trend={enhancedDashboardStats.pendingTrend}
              sparkline={enhancedDashboardStats.pendingSparkline}
              iconColor="text-warning-600 dark:text-warning-400"
              iconBg="bg-warning-100 dark:bg-warning-500/20"
            />
            <EnhancedStatCard
              icon={CheckCircle}
              label="Published"
              value={enhancedDashboardStats.published}
              trend={enhancedDashboardStats.publishedTrend}
              sparkline={enhancedDashboardStats.publishedSparkline}
              iconColor="text-success-600 dark:text-success-400"
              iconBg="bg-success-100 dark:bg-success-500/20"
            />
          </GridWrapper>
          
          <GridWrapper preset="stats" className="mb-6">
            <EnhancedStatCard
              icon={Archive}
              label="Archived"
              value={enhancedDashboardStats.archived}
              trend={enhancedDashboardStats.archivedTrend}
              sparkline={enhancedDashboardStats.archivedSparkline}
              iconColor="text-blue-600 dark:text-blue-400"
              iconBg="bg-blue-100 dark:bg-blue-500/20"
            />
            <EnhancedStatCard
              icon={CalendarClock}
              label="Scheduled"
              value={enhancedDashboardStats.scheduled}
              trend={enhancedDashboardStats.scheduledTrend}
              sparkline={enhancedDashboardStats.scheduledSparkline}
              iconColor="text-purple-600 dark:text-purple-400"
              iconBg="bg-purple-100 dark:bg-purple-500/20"
            />
            <EnhancedStatCard
              icon={Users}
              label="Active Authors"
              value={authorStats.length}
              iconColor="text-emerald-600 dark:text-emerald-400"
              iconBg="bg-emerald-100 dark:bg-emerald-500/20"
            />
            <EnhancedStatCard
              icon={TrendingUp}
              label="Avg. Articles/Author"
              value={(stats.total / Math.max(authorStats.length, 1)).toFixed(1)}
              iconColor="text-orange-600 dark:text-orange-400"
              iconBg="bg-orange-100 dark:bg-orange-500/20"
            />
          </GridWrapper>

          {/* Charts row: Pie + Bar */}
          <GridWrapper preset="halves" gap="lg" className="mb-6">
            <StatusPieChart segments={pieSegments} />
            <AuthorBarChart authors={authorStats} />
          </GridWrapper>

          {/* Pending review + Performance */}
          <GridWrapper preset="halves" gap="lg" className="mb-6">
            <PendingReviewList articles={articles} />
            <PerformanceSummary />
          </GridWrapper>

          {/* Heatmap */}
          <div className="mb-6">
            <PublishingHeatmap articles={articles} />
          </div>

          {/* Recent activity */}
          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 mb-6">
            <div className="border-b border-gray-200 dark:border-gray-800 px-5 py-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {recentArticles.length === 0 ? (
                <div className="px-5 py-8 text-center text-gray-500 dark:text-gray-400 text-sm">No articles yet.</div>
              ) : recentArticles.map((article) => (
                <div key={article.id} className="flex items-center justify-between px-5 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{article.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      by {article.authorName} &middot; {new Date(article.updatedAt).toLocaleDateString()}
                      <span className="inline-flex items-center gap-1 ml-2">
                        <FolderOpen className="w-3 h-3" />
                        {categoryLabels[article.category] ?? article.category}
                      </span>
                    </p>
                  </div>
                  <StatusPill status={article.status} className="ml-3 whitespace-nowrap" />
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Components */}
          <div className="space-y-6 mb-6">
            {/* Content Performance */}
            <ContentPerformanceChart />

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Author Analytics */}
              <AuthorAnalytics />

              {/* Engagement Metrics */}
              <EngagementMetrics />
            </div>
          </div>

          {/* Schedule Queue */}
          {(isAdmin || isJournalist) && scheduledCount > 0 && (
            <ScheduleQueue articles={articles} workflow={workflow} isAdmin={isAdmin} />
          )}
        </>
      )}
    </div>
  );
}

/** Skeleton loading state for the dashboard */
function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <SkeletonStatGrid count={6} preset="wide" />

      <GridWrapper preset="halves" gap="lg">
        {[1, 2].map((i) => (
          <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 h-52">
            <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700 mb-4" />
            <div className="h-28 w-28 rounded-full bg-gray-100 dark:bg-gray-800 mx-auto" />
          </div>
        ))}
      </GridWrapper>

      <GridWrapper preset="halves" gap="lg">
        {[1, 2].map((i) => (
          <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-3">
            <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
            {[1, 2, 3].map((j) => (
              <div key={j} className="flex items-center justify-between">
                <div className="h-3 w-40 rounded bg-gray-100 dark:bg-gray-800" />
                <div className="h-3 w-16 rounded bg-gray-100 dark:bg-gray-800" />
              </div>
            ))}
          </div>
        ))}
      </GridWrapper>

      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 h-24">
        <div className="h-4 w-36 rounded bg-gray-200 dark:bg-gray-700 mb-3" />
        <div className="flex gap-1 h-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex-1 flex flex-col gap-1">
              {Array.from({ length: 7 }).map((_, j) => (
                <div key={j} className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}