import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface UsersStatGridProps {
  stats: {
    total: number;
    active: number;
    premium: number;
    kycVerified: number;
  };
}

export function UsersStatGrid({ stats }: UsersStatGridProps) {
  return (
    <GridWrapper preset="bar">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:shadow-brand-500/5 hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Users</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-success-200 dark:hover:border-success-800 hover:shadow-lg hover:shadow-success-500/5 hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active</p>
        <p className="text-3xl font-bold text-success-600 dark:text-success-400">{stats.active}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:shadow-brand-500/5 hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Premium</p>
        <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{stats.premium}</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:border-blue-light-200 dark:hover:border-blue-light-800 hover:shadow-lg hover:shadow-blue-light-500/5 hover:-translate-y-1">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">KYC Verified</p>
        <p className="text-3xl font-bold text-blue-light-600 dark:text-blue-light-400">{stats.kycVerified}</p>
      </div>
    </GridWrapper>
  );
}
