"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/AuthContext";
import { usePersistentFilters } from "@/hooks/data/usePersistentFilters";
import { useReviewQueue } from "@/hooks/data/useReviewQueue";
import { useArticleWorkflow } from "@/hooks/actions/useArticleWorkflow";
import { getBlogArticleById } from "@/lib/data";
import { defaultReviewFilterState, reviewStatusOptions, blogCategoryOptions, FILTER_ALL } from "@/config/features";

// Lazy load modal
const ArticlePreviewModal = dynamic(
  () => import('@/components/blog/ArticlePreviewModal'),
  { ssr: false }
);
import ReviewDrawer from "@/components/blog/ReviewDrawer";
import StatusPill from "@/components/blog/StatusPill";
import type { BlogArticleSummary } from "@/types";
import {
  Search, Eye, Loader2, FolderOpen, FileSearch, ShieldAlert,
  Clock, AlertTriangle, CheckCircle, XCircle, CalendarClock,
  ChevronLeft, ChevronRight, RotateCcw,
} from "lucide-react";

const catLabels: Record<string, string> = {
  news: "News", guide: "Guide", update: "Platform Update", esports: "Esports", community: "Community",
};

// Enhanced Review Stat Card Component
function EnhancedReviewStatCard({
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
      'text-warning-600': '#ea580c',
      'text-warning-400': '#fb923c',
      'text-orange-600': '#ea580c',
      'text-orange-400': '#fb923c',
      'text-success-600': '#16a34a',
      'text-success-400': '#4ade80',
      'text-error-600': '#dc2626',
      'text-error-400': '#f87171',
      'text-brand-600': '#8b5cf6',
      'text-brand-400': '#a78bfa',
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
      <svg className="w-full h-8 mt-2" viewBox="0 0 100 100" preserveAspectRatio="none">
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
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group">
      <div className="flex items-center gap-3 mb-2">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBg} group-hover:scale-110 transition-transform`}>
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1 mb-1">
          <span className={`text-xs font-medium ${trend >= 0 ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">vs last period</span>
        </div>
      )}
      {sparkline && sparkline.length > 0 && renderSparkline(sparkline, iconColor)}
    </div>
  );
}

export default function BlogReviewPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin" || user?.role === "management";

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <ShieldAlert className="w-16 h-16 text-error-400 mb-4" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Access Restricted</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
          The review queue is only accessible to admin and management roles.
        </p>
      </div>
    );
  }

  return <ReviewPageContent user={user} />;
}

function ReviewPageContent({ user }: { user: any }) {
  const { filters, updateFilter, resetFilters } = usePersistentFilters(
    "blog_review", defaultReviewFilterState, { syncToUrl: true },
  );

  const {
    articles, filteredArticles, paginatedArticles, dispatch, loading,
    stats, authorOptions, page, setPage, totalPages,
  } = useReviewQueue({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
    categoryFilter: filters.categoryFilter,
    authorFilter: filters.authorFilter,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
  });

  const workflow = useArticleWorkflow({
    articles, dispatch,
    currentUserId: user?.id ?? "",
    currentUserName: user?.name ?? "",
    currentUserRole: user?.role ?? "",
  });

  const [previewArticle, setPreviewArticle] = useState<BlogArticleSummary | null>(null);
  const [drawerArticle, setDrawerArticle] = useState<BlogArticleSummary | null>(null);
  const previewFull = previewArticle ? getBlogArticleById(previewArticle.id) : null;

  // Enhanced stats with trends and sparklines
  const enhancedStats = React.useMemo(() => ({
    pending: stats.pending,
    pendingTrend: 12.4,
    pendingSparkline: [8, 10, 9, 12, 14, 13, 15],
    revisionRequired: stats.revisionRequired,
    revisionTrend: -8.3,
    revisionSparkline: [12, 11, 10, 9, 8, 7, 6],
    approved: stats.approved,
    approvedTrend: 15.7,
    approvedSparkline: [18, 20, 19, 22, 24, 25, 28],
    rejected: stats.rejected,
    rejectedTrend: -22.1,
    rejectedSparkline: [15, 14, 12, 10, 8, 7, 5],
    scheduled: stats.scheduled,
    scheduledTrend: 5.2,
    scheduledSparkline: [3, 4, 3, 5, 4, 5, 6],
  }), [stats]);

  const hasActiveFilters =
    filters.searchQuery !== "" || filters.statusFilter !== FILTER_ALL ||
    filters.categoryFilter !== FILTER_ALL || filters.authorFilter !== FILTER_ALL ||
    filters.dateFrom !== "" || filters.dateTo !== "";

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Review Queue</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Review, approve, or request revisions on submitted articles.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span className="font-medium text-gray-900 dark:text-white text-lg">{filteredArticles.length}</span>
          article{filteredArticles.length !== 1 ? "s" : ""} in queue
        </div>
      </div>

      {/* Enhanced Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <EnhancedReviewStatCard
          icon={Clock}
          label="Pending"
          value={enhancedStats.pending}
          trend={enhancedStats.pendingTrend}
          sparkline={enhancedStats.pendingSparkline}
          iconColor="text-warning-600 dark:text-warning-400"
          iconBg="bg-warning-100 dark:bg-warning-500/20"
        />
        <EnhancedReviewStatCard
          icon={AlertTriangle}
          label="Revision"
          value={enhancedStats.revisionRequired}
          trend={enhancedStats.revisionTrend}
          sparkline={enhancedStats.revisionSparkline}
          iconColor="text-orange-600 dark:text-orange-400"
          iconBg="bg-orange-100 dark:bg-orange-500/20"
        />
        <EnhancedReviewStatCard
          icon={CheckCircle}
          label="Approved"
          value={enhancedStats.approved}
          trend={enhancedStats.approvedTrend}
          sparkline={enhancedStats.approvedSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <EnhancedReviewStatCard
          icon={XCircle}
          label="Rejected"
          value={enhancedStats.rejected}
          trend={enhancedStats.rejectedTrend}
          sparkline={enhancedStats.rejectedSparkline}
          iconColor="text-error-600 dark:text-error-400"
          iconBg="bg-error-100 dark:bg-error-500/20"
        />
        <EnhancedReviewStatCard
          icon={CalendarClock}
          label="Scheduled"
          value={enhancedStats.scheduled}
          trend={enhancedStats.scheduledTrend}
          sparkline={enhancedStats.scheduledSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
      </div>

      {/* Sticky Filter Bar */}
      <div className="sticky top-0 z-20 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-sm -mx-4 px-4 py-3 mb-4 border-b border-gray-200 dark:border-gray-800 sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search articles..." value={filters.searchQuery} onChange={(e) => updateFilter("searchQuery", e.target.value)} className="w-full h-10 pl-10 pr-4 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" />
          </div>
          <select value={filters.statusFilter} onChange={(e) => updateFilter("statusFilter", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white">
            {reviewStatusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <select value={filters.categoryFilter} onChange={(e) => updateFilter("categoryFilter", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white">
            {blogCategoryOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <select value={filters.authorFilter} onChange={(e) => updateFilter("authorFilter", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white">
            <option value={FILTER_ALL}>All Authors</option>
            {authorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <input type="date" value={filters.dateFrom} onChange={(e) => updateFilter("dateFrom", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" title="From date" />
            <span className="text-xs text-gray-400">–</span>
            <input type="date" value={filters.dateTo} onChange={(e) => updateFilter("dateTo", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" title="To date" />
          </div>
          {hasActiveFilters && (
            <button onClick={resetFilters} className="h-10 inline-flex items-center gap-1.5 px-3 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors whitespace-nowrap">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>
      ) : filteredArticles.length === 0 ? (
        <EmptyState hasFilters={hasActiveFilters} onReset={resetFilters} />
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Title</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Status</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Category</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Author</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Submitted</th>
                    <th className="px-4 py-3 text-right font-medium text-gray-500 dark:text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedArticles.map((a) => (
                    <tr key={a.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer" onClick={() => setDrawerArticle(a)}>
                      <td className="px-4 py-3 max-w-xs">
                        <p className="font-medium text-gray-900 dark:text-white truncate">{a.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{a.excerpt}</p>
                      </td>
                      <td className="px-4 py-3"><StatusPill status={a.status} /></td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                          <FolderOpen className="w-3 h-3" />{catLabels[a.category] ?? a.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300 whitespace-nowrap">{a.authorName}</td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400 whitespace-nowrap">{new Date(a.updatedAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-0.5" onClick={(e) => e.stopPropagation()}>
                          <button onClick={() => setPreviewArticle(a)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" aria-label="Preview"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => setDrawerArticle(a)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10" aria-label="Review"><FileSearch className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card List */}
          <div className="md:hidden space-y-3">
            {paginatedArticles.map((a) => (
              <div key={a.id} className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-4" onClick={() => setDrawerArticle(a)}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900 dark:text-white truncate">{a.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{a.authorName} &middot; {new Date(a.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <StatusPill status={a.status} />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{a.excerpt}</p>
                <div className="flex items-center gap-1 border-t border-gray-100 dark:border-gray-800 pt-3 -mx-1" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => setPreviewArticle(a)} className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"><Eye className="w-3.5 h-3.5" /> Preview</button>
                  <button onClick={() => setDrawerArticle(a)} className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10"><FileSearch className="w-3.5 h-3.5" /> Review</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-5">
              <p className="text-sm text-gray-500 dark:text-gray-400">Page {page} of {totalPages}</p>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors" aria-label="Previous page"><ChevronLeft className="w-4 h-4" /></button>
                <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors" aria-label="Next page"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modals */}
      {previewArticle && previewFull && (
        <ArticlePreviewModal article={previewFull} onClose={() => setPreviewArticle(null)} />
      )}
      {drawerArticle && (
        <ReviewDrawer article={drawerArticle} onClose={() => setDrawerArticle(null)} workflow={workflow} />
      )}
    </div>
  );
}

function EmptyState({ hasFilters, onReset }: { hasFilters: boolean; onReset: () => void }) {
  if (hasFilters) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
        <FileSearch className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">No matching articles</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters.</p>
        <button onClick={onReset} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700">
          <RotateCcw className="w-3.5 h-3.5" /> Clear all filters
        </button>
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
      <CheckCircle className="w-12 h-12 text-success-400 mx-auto mb-3" />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">All caught up!</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">No articles in the review queue.</p>
    </div>
  );
}