import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface StaffStatsProps {
  stats: {
    total: number;
    management: number;
    admin: number;
    moderator: number;
  };
}

export function StaffStats({ stats }: StaffStatsProps) {
  return (
    <GridWrapper preset="bar">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Staff</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-purple-200 dark:hover:border-purple-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Management</p>
        <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.management}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Admins</p>
        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.admin}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-green-200 dark:hover:border-green-800 hover:shadow-lg hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Moderators</p>
        <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.moderator}</p>
      </div>
    </GridWrapper>
  );
}
