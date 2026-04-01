import React from 'react';
import Link from 'next/link';
import { FileText, Eye, Clock, CheckCircle } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  status: 'draft' | 'pending' | 'published';
  views?: number;
  lastEdited: Date;
  category: string;
}

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Top 10 Strategies for Winning in CS:GO',
    status: 'published',
    views: 1234,
    lastEdited: new Date(Date.now() - 2 * 24 * 60 * 60000),
    category: 'Guide',
  },
  {
    id: '2',
    title: 'Upcoming Tournament Schedule - March 2026',
    status: 'pending',
    lastEdited: new Date(Date.now() - 3 * 60 * 60000),
    category: 'News',
  },
  {
    id: '3',
    title: 'Interview with Pro Player: Tips and Tricks',
    status: 'draft',
    lastEdited: new Date(Date.now() - 30 * 60000),
    category: 'Esports',
  },
  {
    id: '4',
    title: 'New Battle Pass Season Preview',
    status: 'published',
    views: 856,
    lastEdited: new Date(Date.now() - 5 * 24 * 60 * 60000),
    category: 'Update',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'published':
      return 'bg-success-100 dark:bg-success-900/20 text-success-700 dark:text-success-400';
    case 'pending':
      return 'bg-warning-100 dark:bg-warning-900/20 text-warning-700 dark:text-warning-400';
    case 'draft':
      return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400';
    default:
      return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'published':
      return CheckCircle;
    case 'pending':
      return Clock;
    case 'draft':
      return FileText;
    default:
      return FileText;
  }
};

const formatTimeAgo = (date: Date) => {
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export function MyArticlesWidget() {
  const draftCount = mockArticles.filter(a => a.status === 'draft').length;
  const pendingCount = mockArticles.filter(a => a.status === 'pending').length;

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">My Articles</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {draftCount} drafts, {pendingCount} pending
            </p>
          </div>
        </div>
        <Link
          href="/blog/my"
          className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {mockArticles.slice(0, 4).map((article) => {
          const StatusIcon = getStatusIcon(article.status);
          return (
            <Link
              key={article.id}
              href={`/blog/${article.id}`}
              className="block p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-brand-200 dark:hover:border-brand-800"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{article.category}</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(article.status)}`}>
                      <StatusIcon className="w-3 h-3" />
                      {article.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">
                    {article.title}
                  </h4>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTimeAgo(article.lastEdited)}
                </span>
                {article.views && (
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {article.views.toLocaleString()} views
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {mockArticles.length === 0 && (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No articles yet</p>
          <Link
            href="/blog/new"
            className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            Create your first article
          </Link>
        </div>
      )}
    </div>
  );
}
