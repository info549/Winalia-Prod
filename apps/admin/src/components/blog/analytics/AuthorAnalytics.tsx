"use client";

import React from 'react';
import { User, FileText, TrendingUp, Award, Clock } from 'lucide-react';

interface AuthorStat {
  id: string;
  name: string;
  avatar?: string;
  articlesCount: number;
  totalViews: number;
  avgEngagement: number;
  publishRate: number;
  trend: number;
}

interface AuthorAnalyticsProps {
  authors?: AuthorStat[];
  limit?: number;
}

export default function AuthorAnalytics({ authors, limit = 5 }: AuthorAnalyticsProps) {
  // Mock data if none provided
  const topAuthors: AuthorStat[] = authors || [
    {
      id: '1',
      name: 'Emma Press',
      articlesCount: 24,
      totalViews: 15420,
      avgEngagement: 9.2,
      publishRate: 3.5,
      trend: 15.3,
    },
    {
      id: '2',
      name: 'Alex Winter',
      articlesCount: 18,
      totalViews: 12850,
      avgEngagement: 8.7,
      publishRate: 2.8,
      trend: 8.1,
    },
    {
      id: '3',
      name: 'Sarah Chen',
      articlesCount: 16,
      totalViews: 11200,
      avgEngagement: 7.9,
      publishRate: 2.5,
      trend: -2.4,
    },
    {
      id: '4',
      name: 'Mike Johnson',
      articlesCount: 14,
      totalViews: 9800,
      avgEngagement: 7.5,
      publishRate: 2.2,
      trend: 12.7,
    },
    {
      id: '5',
      name: 'Lisa Park',
      articlesCount: 12,
      totalViews: 8600,
      avgEngagement: 7.1,
      publishRate: 2.0,
      trend: 5.9,
    },
  ];

  const displayedAuthors = topAuthors.slice(0, limit);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-green-500',
      'bg-orange-500',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Top Authors
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Most active contributors this month
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
          <Award className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
            Leaderboard
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {displayedAuthors.map((author, index) => (
          <div
            key={author.id}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group"
          >
            <div className="flex items-center gap-4">
              {/* Rank Badge */}
              <div className="flex-shrink-0">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    index === 0
                      ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                      : index === 1
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      : index === 2
                      ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {index + 1}
                </div>
              </div>

              {/* Avatar */}
              <div className="flex-shrink-0">
                <div
                  className={`w-12 h-12 rounded-xl ${getAvatarColor(
                    index
                  )} flex items-center justify-center text-white font-semibold text-sm group-hover:scale-110 transition-transform`}
                >
                  {getInitials(author.name)}
                </div>
              </div>

              {/* Author Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {author.name}
                  </h4>
                  {author.trend >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5 text-success-600 dark:text-success-400 flex-shrink-0" />
                  ) : (
                    <TrendingUp className="w-3.5 h-3.5 text-error-600 dark:text-error-400 flex-shrink-0 rotate-180" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      author.trend >= 0
                        ? 'text-success-600 dark:text-success-400'
                        : 'text-error-600 dark:text-error-400'
                    }`}
                  >
                    {author.trend >= 0 ? '+' : ''}
                    {author.trend}%
                  </span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-3 mt-2">
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Articles</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {author.articlesCount}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Views</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {(author.totalViews / 1000).toFixed(1)}k
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Engagement</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {author.avgEngagement}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Rate</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {author.publishRate}/wk
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
