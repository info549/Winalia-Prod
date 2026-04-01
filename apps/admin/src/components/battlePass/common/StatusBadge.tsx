import React from 'react';
import type { SeasonStatus } from '@/types/battlePass';

interface StatusBadgeProps {
  status: SeasonStatus;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const styles = {
    active: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300',
    draft: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    ended: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  return (
    <span className={`inline-flex font-medium rounded-full ${styles[status]} ${sizeClasses[size]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
