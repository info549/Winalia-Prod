"use client";

import React from 'react';
import { Heart, MessageCircle, Share2, Bookmark, ThumbsUp, Eye } from 'lucide-react';

interface EngagementData {
  date: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  bookmarks: number;
}

interface EngagementMetricsProps {
  data?: EngagementData[];
  timeRange?: '7d' | '30d' | '90d';
}

export default function EngagementMetrics({ data, timeRange = '7d' }: EngagementMetricsProps) {
  // Mock data if none provided
  const engagementData: EngagementData[] = data || [
    { date: '2025-01-18', views: 3200, likes: 245, comments: 42, shares: 18, bookmarks: 67 },
    { date: '2025-01-19', views: 3800, likes: 289, comments: 51, shares: 24, bookmarks: 78 },
    { date: '2025-01-20', views: 4100, likes: 312, comments: 48, shares: 21, bookmarks: 82 },
    { date: '2025-01-21', views: 3900, likes: 298, comments: 45, shares: 19, bookmarks: 75 },
    { date: '2025-01-22', views: 4500, likes: 342, comments: 58, shares: 29, bookmarks: 91 },
    { date: '2025-01-23', views: 4800, likes: 365, comments: 62, shares: 31, bookmarks: 98 },
    { date: '2025-01-24', views: 5200, likes: 398, comments: 67, shares: 35, bookmarks: 105 },
  ];

  const calculateTotal = (key: keyof Omit<EngagementData, 'date'>) => {
    return engagementData.reduce((sum, item) => sum + item[key], 0);
  };

  const calculateAverage = (key: keyof Omit<EngagementData, 'date'>) => {
    return Math.round(calculateTotal(key) / engagementData.length);
  };

  const metrics = [
    {
      label: 'Total Views',
      value: calculateTotal('views'),
      avg: calculateAverage('views'),
      icon: Eye,
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      borderColor: 'border-blue-200 dark:border-blue-800',
    },
    {
      label: 'Likes',
      value: calculateTotal('likes'),
      avg: calculateAverage('likes'),
      icon: ThumbsUp,
      color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      borderColor: 'border-green-200 dark:border-green-800',
    },
    {
      label: 'Comments',
      value: calculateTotal('comments'),
      avg: calculateAverage('comments'),
      icon: MessageCircle,
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
      borderColor: 'border-purple-200 dark:border-purple-800',
    },
    {
      label: 'Shares',
      value: calculateTotal('shares'),
      avg: calculateAverage('shares'),
      icon: Share2,
      color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
      borderColor: 'border-orange-200 dark:border-orange-800',
    },
    {
      label: 'Bookmarks',
      value: calculateTotal('bookmarks'),
      avg: calculateAverage('bookmarks'),
      icon: Bookmark,
      color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
      borderColor: 'border-pink-200 dark:border-pink-800',
    },
  ];

  const renderChart = () => {
    const maxValue = Math.max(...engagementData.map((d) => d.views));
    const chartHeight = 120;

    return (
      <div className="mt-6">
        <div className="flex items-end justify-between h-32 gap-2">
          {engagementData.map((item, index) => {
            const barHeight = (item.views / maxValue) * chartHeight;
            const date = new Date(item.date);
            const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });

            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full group">
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    <div className="bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                      <p className="font-semibold mb-1">{dayLabel}</p>
                      <p>{item.views.toLocaleString()} views</p>
                      <p>{item.likes} likes</p>
                      <p>{item.comments} comments</p>
                    </div>
                  </div>

                  {/* Bar */}
                  <div
                    className="w-full bg-gradient-to-t from-brand-500 to-brand-400 rounded-t-lg transition-all duration-300 hover:from-brand-600 hover:to-brand-500 cursor-pointer"
                    style={{ height: `${barHeight}px` }}
                  />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                  {dayLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Engagement Metrics
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Audience interaction over time
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
            {timeRange === '7d' ? 'Last 7 Days' : timeRange === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className={`rounded-xl border ${metric.borderColor} bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-1 group`}
          >
            <div className={`w-10 h-10 rounded-lg ${metric.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <metric.icon className="w-5 h-5" />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{metric.label}</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {metric.value.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ~{metric.avg}/day avg
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Views Trend
        </h4>
        {renderChart()}
      </div>

      {/* Engagement Rate */}
      <div className="mt-6 flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-brand-50 to-purple-50 dark:from-brand-900/20 dark:to-purple-900/20 border border-brand-200 dark:border-brand-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center">
            <Heart className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Overall Engagement Rate
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {((calculateTotal('likes') + calculateTotal('comments') + calculateTotal('shares')) / calculateTotal('views') * 100).toFixed(1)}%
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Interactions</p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {(calculateTotal('likes') + calculateTotal('comments') + calculateTotal('shares') + calculateTotal('bookmarks')).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
