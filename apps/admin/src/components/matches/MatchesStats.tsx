import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface MatchesStatsProps {
  stats: {
    total: number;
    inProgress: number;
    waiting: number;
    completed: number;
    disputed: number;
  };
}

export function MatchesStats({ stats }: MatchesStatsProps) {
  return (
    <GridWrapper preset="quint">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Matches</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">In Progress</p>
        <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{stats.inProgress}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-warning-200 dark:hover:border-warning-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Waiting</p>
        <p className="text-3xl font-bold text-warning-600 dark:text-warning-400">{stats.waiting}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-success-200 dark:hover:border-success-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Completed</p>
        <p className="text-3xl font-bold text-success-600 dark:text-success-400">{stats.completed}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-error-200 dark:hover:border-error-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Disputed</p>
        <p className="text-3xl font-bold text-error-600 dark:text-error-400">{stats.disputed}</p>
      </div>
    </GridWrapper>
  );
}
