"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useBlogAuditLogs } from "@/hooks/data/useBlogAuditLogs";
import { useBlogArticlesData } from "@/hooks/data/useBlogArticlesData";
import { usePersistentFilters } from "@/hooks/data/usePersistentFilters";
import { FILTER_ALL } from "@/config/features";
import AuditLogList from "@/components/blog/AuditLogList";
import { ShieldAlert, Loader2, RotateCcw, Download, ChevronLeft, ChevronRight, ClipboardList } from "lucide-react";

const defaultFilters: { actionFilter: string; userFilter: string; dateFrom: string; dateTo: string } = {
  actionFilter: FILTER_ALL, userFilter: FILTER_ALL, dateFrom: "", dateTo: "",
};

export default function BlogAuditPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin" || user?.role === "management";
  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <ShieldAlert className="w-16 h-16 text-error-400 mb-4" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Access Restricted</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">The audit log is only accessible to admin and management roles.</p>
      </div>
    );
  }
  return <AuditContent />;
}

function AuditContent() {
  const { filters, updateFilter, resetFilters } = usePersistentFilters("blog_audit", defaultFilters, { syncToUrl: true });
  const { paginatedLogs, loading, page, setPage, totalPages, actorOptions, actionOptions, exportCsv, logs } = useBlogAuditLogs({
    actionFilter: filters.actionFilter, userFilter: filters.userFilter, dateFrom: filters.dateFrom, dateTo: filters.dateTo,
  });
  const { articles } = useBlogArticlesData({});
  const articleTitles = React.useMemo(() => {
    const m: Record<string, string> = {};
    articles.forEach((a) => { m[a.id] = a.title; });
    return m;
  }, [articles]);
  const hasFilters = filters.actionFilter !== FILTER_ALL || filters.userFilter !== FILTER_ALL || filters.dateFrom !== "" || filters.dateTo !== "";

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><ClipboardList className="w-6 h-6 text-brand-500" />Blog Audit Log</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Complete history of all blog actions.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500"><span className="font-medium text-gray-900 dark:text-white text-lg">{logs.length}</span> entries</span>
          <button onClick={exportCsv} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Download className="w-4 h-4" />Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-0 z-20 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-sm -mx-4 px-4 py-3 mb-4 border-b border-gray-200 dark:border-gray-800 sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
          <select value={filters.actionFilter} onChange={(e) => updateFilter("actionFilter", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white">
            <option value={FILTER_ALL}>All Actions</option>
            {actionOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <select value={filters.userFilter} onChange={(e) => updateFilter("userFilter", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white">
            <option value={FILTER_ALL}>All Users</option>
            {actorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <input type="date" value={filters.dateFrom} onChange={(e) => updateFilter("dateFrom", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" title="From" />
            <span className="text-xs text-gray-400">–</span>
            <input type="date" value={filters.dateTo} onChange={(e) => updateFilter("dateTo", e.target.value)} className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" title="To" />
          </div>
          {hasFilters && (
            <button onClick={resetFilters} className="h-10 inline-flex items-center gap-1.5 px-3 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors whitespace-nowrap">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 px-5">
          <AuditLogList logs={paginatedLogs} showArticle articleTitles={articleTitles} />
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-5">
          <p className="text-sm text-gray-500 dark:text-gray-400">Page {page} of {totalPages}</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors" aria-label="Previous"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors" aria-label="Next"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}