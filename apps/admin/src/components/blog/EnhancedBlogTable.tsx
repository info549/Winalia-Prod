"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Eye, Edit3, Trash2, MoreVertical, ArrowUpDown, ArrowUp, ArrowDown,
  CheckSquare, Square, Calendar, User, FolderOpen, TrendingUp,
} from 'lucide-react';
import StatusPill from './StatusPill';
import type { BlogArticleSummary } from '@/types';

type SortField = 'title' | 'authorName' | 'category' | 'status' | 'createdAt' | 'updatedAt' | 'views';
type SortDirection = 'asc' | 'desc';

interface EnhancedBlogTableProps {
  articles: BlogArticleSummary[];
  onPreview?: (article: BlogArticleSummary) => void;
  onEdit?: (article: BlogArticleSummary) => void;
  onDelete?: (article: BlogArticleSummary) => void;
  onBulkAction?: (action: string, articleIds: string[]) => void;
  showBulkActions?: boolean;
  showViews?: boolean;
}

const categoryLabels: Record<string, string> = {
  news: 'News',
  guide: 'Guide',
  update: 'Update',
  esports: 'Esports',
  community: 'Community',
};

export default function EnhancedBlogTable({
  articles,
  onPreview,
  onEdit,
  onDelete,
  onBulkAction,
  showBulkActions = true,
  showViews = true,
}: EnhancedBlogTableProps) {
  const [sortField, setSortField] = useState<SortField>('updatedAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showActionsFor, setShowActionsFor] = useState<string | null>(null);

  // Sorting logic
  const sortedArticles = useMemo(() => {
    const sorted = [...articles].sort((a, b) => {
      let aVal: any;
      let bVal: any;

      // Handle special cases
      if (sortField === 'views') {
        aVal = (a as any).views || 0;
        bVal = (b as any).views || 0;
      } else {
        aVal = a[sortField as keyof BlogArticleSummary];
        bVal = b[sortField as keyof BlogArticleSummary];
      }

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [articles, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === articles.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(articles.map((a) => a.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleBulkAction = (action: string) => {
    if (onBulkAction && selectedIds.size > 0) {
      onBulkAction(action, Array.from(selectedIds));
      setSelectedIds(new Set());
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-4 h-4 text-brand-600 dark:text-brand-400" />
    ) : (
      <ArrowDown className="w-4 h-4 text-brand-600 dark:text-brand-400" />
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
      {/* Bulk Actions Bar */}
      {showBulkActions && selectedIds.size > 0 && (
        <div className="bg-brand-50 dark:bg-brand-900/20 border-b border-brand-200 dark:border-brand-800 px-6 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">
              {selectedIds.size} article{selectedIds.size !== 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleBulkAction('approve')}
                className="px-3 py-1.5 rounded-lg text-sm font-medium bg-success-600 text-white hover:bg-success-700 transition-colors"
              >
                Approve
              </button>
              <button
                onClick={() => handleBulkAction('archive')}
                className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-600 text-white hover:bg-gray-700 transition-colors"
              >
                Archive
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="px-3 py-1.5 rounded-lg text-sm font-medium bg-error-600 text-white hover:bg-error-700 transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setSelectedIds(new Set())}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
            <tr>
              {showBulkActions && (
                <th className="w-12 px-6 py-4">
                  <button
                    onClick={toggleSelectAll}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    {selectedIds.size === articles.length ? (
                      <CheckSquare className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>
                </th>
              )}
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Title
                  <SortIcon field="title" />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('authorName')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Author
                  <SortIcon field="authorName" />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('category')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Category
                  <SortIcon field="category" />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Status
                  <SortIcon field="status" />
                </button>
              </th>
              {showViews && (
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('views')}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    Views
                    <SortIcon field="views" />
                  </button>
                </th>
              )}
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('updatedAt')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Updated
                  <SortIcon field="updatedAt" />
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {sortedArticles.map((article) => (
              <tr
                key={article.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
              >
                {showBulkActions && (
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleSelect(article.id)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      {selectedIds.has(article.id) ? (
                        <CheckSquare className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                  </td>
                )}
                <td className="px-6 py-4">
                  <div className="flex items-start gap-3">
                    {article.coverImageUrl && (
                      <img
                        src={article.coverImageUrl}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-md">
                        {article.title}
                      </p>
                      {article.excerpt && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-md mt-1">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {article.authorName}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {categoryLabels[article.category] || article.category}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusPill status={article.status} />
                </td>
                {showViews && (
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {((article as any).views || 0).toLocaleString()}
                      </span>
                    </div>
                  </td>
                )}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(article.updatedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    {onPreview && (
                      <button
                        onClick={() => onPreview(article)}
                        className="p-2 rounded-lg text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    {onEdit && (
                      <Link
                        href={`/blog/edit/${article.id}`}
                        className="p-2 rounded-lg text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(article)}
                        className="p-2 rounded-lg text-gray-400 hover:text-error-600 dark:hover:text-error-400 hover:bg-error-50 dark:hover:bg-error-900/20 transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {articles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No articles found</p>
        </div>
      )}
    </div>
  );
}
