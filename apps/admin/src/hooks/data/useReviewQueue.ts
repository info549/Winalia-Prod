import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getBlogArticles } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { BlogArticleSummary, BlogArticleStatus } from '@/types';
import type { BlogArticlesAction } from './useBlogArticlesData';

// ── Reducer ──────────────────────────────────────────────────────────

function reviewQueueReducer(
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

/** Statuses visible in the review queue. */
const REVIEW_STATUSES: BlogArticleStatus[] = [
  'pending_review',
  'revision_required',
  'approved',
  'rejected',
];

interface UseReviewQueueOptions {
  searchQuery?: string;
  statusFilter?: string;
  categoryFilter?: string;
  authorFilter?: string;
  dateFrom?: string;
  dateTo?: string;
}

// ── Pagination ───────────────────────────────────────────────────────

const PAGE_SIZE = 10;

// ── Hook ─────────────────────────────────────────────────────────────

export function useReviewQueue(options: UseReviewQueueOptions = {}) {
  const {
    searchQuery = '',
    statusFilter = FILTER_ALL,
    categoryFilter = FILTER_ALL,
    authorFilter = FILTER_ALL,
    dateFrom = '',
    dateTo = '',
  } = options;

  // Load all articles, then filter to review-relevant statuses
  const initialData = getBlogArticles().filter((a) =>
    REVIEW_STATUSES.includes(a.status) || a.status === 'published',
  );
  const [articles, dispatch] = useReducer(reviewQueueReducer, initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState(1);

  // Simulate async fetch
  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load review queue'));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Filtered list
  const filteredArticles = useMemo(() => {
    return articles
      .filter((a) => {
        const matchesSearch =
          !searchQuery ||
          a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesStatus =
          statusFilter === FILTER_ALL || a.status === statusFilter;
        const matchesCategory =
          categoryFilter === FILTER_ALL || a.category === categoryFilter;
        const matchesAuthor =
          authorFilter === FILTER_ALL || a.authorId === authorFilter;
        const matchesDateFrom =
          !dateFrom || new Date(a.updatedAt) >= new Date(dateFrom);
        const matchesDateTo =
          !dateTo || new Date(a.updatedAt) <= new Date(dateTo + 'T23:59:59');
        return (
          matchesSearch &&
          matchesStatus &&
          matchesCategory &&
          matchesAuthor &&
          matchesDateFrom &&
          matchesDateTo
        );
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      );
  }, [articles, searchQuery, statusFilter, categoryFilter, authorFilter, dateFrom, dateTo]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const paginatedArticles = useMemo(
    () => filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredArticles, page],
  );

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [searchQuery, statusFilter, categoryFilter, authorFilter, dateFrom, dateTo]);

  // Review-specific stats
  const stats = useMemo(() => {
    const pending = articles.filter((a) => a.status === 'pending_review').length;
    const revisionRequired = articles.filter((a) => a.status === 'revision_required').length;
    const approved = articles.filter((a) => a.status === 'approved').length;
    const rejected = articles.filter((a) => a.status === 'rejected').length;
    const scheduled = articles.filter((a) => a.scheduledPublishAt).length;
    return { total: articles.length, pending, revisionRequired, approved, rejected, scheduled };
  }, [articles]);

  // Unique authors for filter dropdown
  const authorOptions = useMemo(() => {
    const map = new Map<string, string>();
    articles.forEach((a) => map.set(a.authorId, a.authorName));
    return Array.from(map.entries()).map(([value, label]) => ({ value, label }));
  }, [articles]);

  return {
    articles,
    filteredArticles,
    paginatedArticles,
    dispatch,
    loading,
    error,
    stats,
    authorOptions,
    page,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE,
    refetch,
  };
}
