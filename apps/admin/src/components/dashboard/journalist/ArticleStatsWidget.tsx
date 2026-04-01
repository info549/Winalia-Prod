import React from 'react';
import { Eye, ThumbsUp, MessageCircle, TrendingUp } from 'lucide-react';

export function ArticleStatsWidget() {
  const stats = [
    {
      label: 'Total Views',
      value: '12.4k',
      change: '+18%',
      isPositive: true,
      icon: Eye,
      color: 'brand',
    },
    {
      label: 'Engagement',
      value: '8.2%',
      change: '+2.3%',
      isPositive: true,
      icon: ThumbsUp,
      color: 'success',
    },
    {
      label: 'Comments',
      value: '234',
      change: '+12',
      isPositive: true,
      icon: MessageCircle,
      color: 'blue',
    },
    {
      label: 'Avg. Read Time',
      value: '3.5m',
      change: '+0.5m',
      isPositive: true,
      icon: TrendingUp,
      color: 'purple',
    },
  ];

  const colorStyles = {
    brand: 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400',
    success: 'bg-success-100 dark:bg-success-500/20 text-success-600 dark:text-success-400',
    blue: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400',
    purple: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400',
  };

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Article Performance</h3>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-lg ${colorStyles[stat.color as keyof typeof colorStyles]} flex items-center justify-center`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <span className={`text-xs font-medium ${stat.isPositive ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
