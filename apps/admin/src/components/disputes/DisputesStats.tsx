import React from 'react';

interface DisputesStatsProps {
  stats: {
    total: number;
    open: number;
    underReview: number;
    resolved: number;
  };
}

export function DisputesStats({ stats }: DisputesStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Disputes</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-error-200 dark:hover:border-error-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Open</p>
        <p className="text-3xl font-bold text-error-600 dark:text-error-400">{stats.open}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-warning-200 dark:hover:border-warning-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Under Review</p>
        <p className="text-3xl font-bold text-warning-600 dark:text-warning-400">{stats.underReview}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-success-200 dark:hover:border-success-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Resolved</p>
        <p className="text-3xl font-bold text-success-600 dark:text-success-400">{stats.resolved}</p>
      </div>
    </div>
  );
}
