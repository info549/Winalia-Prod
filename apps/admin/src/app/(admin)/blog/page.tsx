"use client";

import React, { useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/AuthContext";
import { usePersistentFilters } from "@/hooks/data/usePersistentFilters";
import { useBlogArticlesData } from "@/hooks/data/useBlogArticlesData";
import { useBlogArticleActions } from "@/hooks/actions/useBlogArticleActions";
import { useArticleWorkflow } from "@/hooks/actions/useArticleWorkflow";
import { useBlogTaxonomy } from "@/hooks/data/useBlogTaxonomy";
import { canManageArticle, getDenialMessage } from "@/lib/blog/permissions";
import { useToast } from "@/lib/toast";
import { getBlogArticleById } from "@/lib/data";
import { defaultBlogFilterState, blogStatusOptions, blogCategoryOptions, blogSortOptions } from "@/config/features";
import { calculateEnhancedBlogStats } from "@/lib/blog/blogStatsCalculations";
import { EnhancedBlogStatCards } from "@/components/blog/EnhancedBlogStatCards";
import BlogFilterBar from "@/components/blog/BlogFilterBar";
import MobileFilterDrawer from "@/components/blog/MobileFilterDrawer";
import ArticleDetailsDrawer from "@/components/blog/ArticleDetailsDrawer";

// Lazy load modals
const ArticlePreviewModal = dynamic(
  () => import('@/components/blog/ArticlePreviewModal'),
  { ssr: false }
);
import StatusPill from "@/components/blog/StatusPill";
import type { BlogArticleSummary } from "@/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { adminRoutes } from "@/config/routes";
import {
  Plus, Edit2, Trash2, Eye, Copy, Info, Star, Settings,
  FileText, Clock, CheckCircle, Loader2, ChevronLeft, ChevronRight, FolderOpen,
} from "lucide-react";


export default function BlogArticlesPage() {
  const router = useRouter();
  const { user, hasActionPermission } = useAuth();
  const { addToast } = useToast();
  const isJournalist = user?.role === "journalist";

  const { filters, updateFilter, resetFilters } = usePersistentFilters("blog", defaultBlogFilterState, { syncToUrl: true });

  const {
    articles, filteredArticles, paginatedArticles, dispatch, loading, stats, page, setPage, totalPages,
  } = useBlogArticlesData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
    categoryFilter: filters.categoryFilter,
    authorFilter: filters.authorFilter,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
    sortBy: filters.sortBy as any,
    myAuthorId: isJournalist ? user?.id : undefined,
  });

  // Derive unique author options from articles
  const authorOptions = useMemo(() => {
    const map = new Map<string, string>();
    articles.forEach((a) => map.set(a.authorId, a.authorName));
    return Array.from(map, ([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label));
  }, [articles]);

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const {
    createArticle, duplicateArticle, deleteDraft, isSubmitting,
  } = useBlogArticleActions({
    articles, dispatch, currentUserId: user?.id ?? "", currentUserName: user?.name ?? "",
  });

  const workflow = useArticleWorkflow({
    articles, dispatch, currentUserId: user?.id ?? "", currentUserName: user?.name ?? "", currentUserRole: user?.role ?? "",
  });

  const { categories: blogCategories, featuredCategorySlugs } = useBlogTaxonomy();
  const categoryLabels: Record<string, string> = Object.fromEntries(blogCategories.map((c) => [c.slug, c.name]));
  const featuredSet = new Set(featuredCategorySlugs);

  const isAdmin = user?.role === "admin" || user?.role === "management";

  const [previewArticle, setPreviewArticle] = useState<BlogArticleSummary | null>(null);
  const [drawerArticle, setDrawerArticle] = useState<BlogArticleSummary | null>(null);

  const handleEdit = useCallback((a: BlogArticleSummary) => {
    if (!canManageArticle(user, a as any, "blog:edit_own")) {
      addToast({ type: "error", title: "Unauthorized", message: getDenialMessage("blog:edit_own") });
      return;
    }
    router.push(adminRoutes.blogEdit(a.id));
  }, [user, addToast, router]);

  const handleDelete = useCallback((a: BlogArticleSummary) => {
    if (!canManageArticle(user, a as any, "blog:delete_own")) {
      addToast({ type: "error", title: "Unauthorized", message: getDenialMessage("blog:delete_own") });
      return;
    }
    deleteDraft(a.id);
  }, [user, addToast, deleteDraft]);

  const enhancedStats = useMemo(() => calculateEnhancedBlogStats(articles), [articles]);

  const previewFull = previewArticle ? getBlogArticleById(previewArticle.id) : null;

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Articles</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isJournalist ? "Manage your articles" : "Manage all blog content"}
          </p>
        </div>
        {hasActionPermission("blog:create") && (
          <div className="flex items-center gap-2">
            <Link href="/blog/settings" className="inline-flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </Link>
            <Link href={adminRoutes.blogNew} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors">
              <Plus className="w-4 h-4" />
              New Article
            </Link>
          </div>
        )}
      </div>

      {/* Enhanced Stat Cards */}
      {loading ? (
        <div className="space-y-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 h-32 animate-pulse">
                <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700 mb-2" />
                <div className="h-6 w-16 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <EnhancedBlogStatCards stats={enhancedStats} />
        </div>
      )}

      {/* Filter Bar */}
      <BlogFilterBar
        filters={filters}
        updateFilter={updateFilter}
        resetFilters={resetFilters}
        statusOptions={blogStatusOptions}
        categoryOptions={blogCategoryOptions}
        authorOptions={authorOptions}
        sortOptions={blogSortOptions}
        resultCount={filteredArticles.length}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
      />

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
        </div>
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
                    <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">Updated</th>
                    <th className="px-4 py-3 text-right font-medium text-gray-500 dark:text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedArticles.length === 0 ? (
                    <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-500 dark:text-gray-400">No articles found.</td></tr>
                  ) : paginatedArticles.map((a) => (
                    <tr key={a.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-4 py-3 max-w-xs">
                        <p className="font-medium text-gray-900 dark:text-white truncate">{a.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{a.excerpt}</p>
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill status={a.status} />
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                          <FolderOpen className="w-3 h-3" />
                          {categoryLabels[a.category] ?? a.category}
                          {featuredSet.has(a.category) && <Star className="w-3 h-3 text-warning-400 fill-warning-400" />}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300 whitespace-nowrap">{a.authorName}</td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400 whitespace-nowrap">{new Date(a.updatedAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-0.5">
                          <button onClick={() => setDrawerArticle(a)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10" aria-label="Details"><Info className="w-4 h-4" /></button>
                          <button onClick={() => handleEdit(a)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" aria-label="Edit"><Edit2 className="w-4 h-4" /></button>
                          <button onClick={() => setPreviewArticle(a)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" aria-label="Preview"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => duplicateArticle(a.id)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" aria-label="Duplicate"><Copy className="w-4 h-4" /></button>
                          {(a.status === "draft" || a.status === "revision_required") && (
                            <button onClick={() => handleDelete(a)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-900/20" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                          )}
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
            {paginatedArticles.length === 0 ? (
              <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-8 text-center text-gray-500 dark:text-gray-400">No articles found.</div>
            ) : paginatedArticles.map((a) => (
              <div key={a.id} className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900 dark:text-white truncate">{a.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{a.authorName} &middot; {new Date(a.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <StatusPill status={a.status} />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{a.excerpt}</p>
                <div className="flex items-center gap-1 border-t border-gray-100 dark:border-gray-800 pt-3 -mx-1">
                  <button onClick={() => setDrawerArticle(a)} className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10"><Info className="w-3.5 h-3.5" /> Details</button>
                  <button onClick={() => handleEdit(a)} className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"><Edit2 className="w-3.5 h-3.5" /> Edit</button>
                  <button onClick={() => setPreviewArticle(a)} className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"><Eye className="w-3.5 h-3.5" /> Preview</button>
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

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        filters={filters}
        updateFilter={updateFilter}
        resetFilters={resetFilters}
        statusOptions={blogStatusOptions}
        categoryOptions={blogCategoryOptions}
        authorOptions={authorOptions}
        sortOptions={blogSortOptions}
      />

      {/* Modals */}
      {previewArticle && previewFull && (
        <ArticlePreviewModal article={previewFull} onClose={() => setPreviewArticle(null)} />
      )}
      {drawerArticle && (
        <ArticleDetailsDrawer
          article={drawerArticle}
          onClose={() => setDrawerArticle(null)}
          workflow={workflow}
          isAdmin={isAdmin}
        />
      )}
    </div>
  );
}