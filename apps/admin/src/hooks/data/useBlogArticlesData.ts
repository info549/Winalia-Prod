import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getBlogArticles, getMyArticles } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { BlogArticle, BlogArticleSummary, BlogArticleStatus, BlogCategory } from '@/types';

// ── Reducer ──────────────────────────────────────────────────────────

export type BlogArticlesAction =
  | { type: 'ADD_ARTICLE'; article: BlogArticleSummary }
  | { type: 'UPDATE_ARTICLE'; articleId: string; updates: Partial<BlogArticleSummary> }
  | { type: 'REMOVE_ARTICLE'; articleId: string }
  | { type: 'ROLLBACK'; articles: BlogArticleSummary[] };

function blogArticlesReducer(
  state: BlogArticleSummary[],
  action: BlogArticlesAction,
): BlogArticleSummary[] {
  switch (action.type) {
    case 'ADD_ARTICLE':
      return [action.article, ...state];
    case 'UPDATE_ARTICLE':
      return state.map((a) =>
        a.id === action.articleId ? { ...a, ...action.updates } : a,
      );
    case 'REMOVE_ARTICLE':
      return state.filter((a) => a.id !== action.articleId);
    case 'ROLLBACK':
      return action.articles;
    default:
      return state;
  }
}

// ── Hook options ─────────────────────────────────────────────────────

export type BlogSortOption = 'newest' | 'oldest' | 'most_active' | 'my_articles';

interface UseBlogArticlesDataOptions {
  searchQuery?: string;
  statusFilter?: string;
  categoryFilter?: string;
  authorFilter?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: BlogSortOption;
  /** When set, only fetch articles for this author (journalist mode). */
  myAuthorId?: string;
}

// ── Pagination ───────────────────────────────────────────────────────

const PAGE_SIZE = 10;

// ── Hook ─────────────────────────────────────────────────────────────

export function useBlogArticlesData(options: UseBlogArticlesDataOptions = {}) {
  const {
    searchQuery = '',
    statusFilter = FILTER_ALL,
    categoryFilter = FILTER_ALL,
    authorFilter = FILTER_ALL,
    dateFrom = '',
    dateTo = '',
    sortBy = 'newest',
    myAuthorId,
  } = options;

  const initialData = myAuthorId ? getMyArticles(myAuthorId) : getBlogArticles();
  const [articles, dispatch] = useReducer(blogArticlesReducer, initialData);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticleSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState(1);

  // Simulate async fetch
  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load articles'));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Keep selectedArticle in sync
  useEffect(() => {
    if (selectedArticle) {
      const updated = articles.find((a) => a.id === selectedArticle.id);
      if (updated) setSelectedArticle(updated);
    }
  }, [articles, selectedArticle]);

  // Filtered list
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return articles
      .filter((a) => {
        const matchesSearch =
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.authorName.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q));
        const matchesStatus = statusFilter === FILTER_ALL || a.status === statusFilter;
        const matchesCategory = categoryFilter === FILTER_ALL || a.category === categoryFilter;
        const matchesAuthor = authorFilter === FILTER_ALL || a.authorId === authorFilter;
        const matchesDateFrom = !dateFrom || a.createdAt >= dateFrom;
        const matchesDateTo = !dateTo || a.createdAt <= `${dateTo}T23:59:59Z`;
        return matchesSearch && matchesStatus && matchesCategory && matchesAuthor && matchesDateFrom && matchesDateTo;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'oldest':
            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          case 'most_active':
            return (b.statusHistory?.length ?? 0) - (a.statusHistory?.length ?? 0);
          case 'my_articles':
            // my articles first (by myAuthorId), then newest
            if (myAuthorId) {
              const aIsMine = a.authorId === myAuthorId ? 0 : 1;
              const bIsMine = b.authorId === myAuthorId ? 0 : 1;
              if (aIsMine !== bIsMine) return aIsMine - bIsMine;
            }
            return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
          case 'newest':
          default:
            return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        }
      });
  }, [articles, searchQuery, statusFilter, categoryFilter, authorFilter, dateFrom, dateTo, sortBy, myAuthorId]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const paginatedArticles = useMemo(
    () => filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredArticles, page],
  );

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [searchQuery, statusFilter, categoryFilter, authorFilter, dateFrom, dateTo, sortBy]);

  // Stats
  const stats = useMemo(
    () => ({
      total: articles.length,
      drafts: articles.filter((a) => a.status === 'draft').length,
      pendingReview: articles.filter((a) => a.status === 'pending_review').length,
      published: articles.filter((a) => a.status === 'published').length,
      archived: articles.filter((a) => a.status === 'archived').length,
    }),
    [articles],
  );

  return {
    articles,
    filteredArticles,
    paginatedArticles,
    selectedArticle,
    setSelectedArticle,
    dispatch,
    loading,
    error,
    stats,
    page,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE,
    refetch,
  };
}