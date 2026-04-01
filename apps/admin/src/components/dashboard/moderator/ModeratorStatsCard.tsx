import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ModeratorStatsCardProps {
  label: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  variant?: 'brand' | 'success' | 'warning' | 'error' | 'blue';
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const variantStyles = {
  brand: 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400',
  success: 'bg-success-100 dark:bg-success-500/20 text-success-600 dark:text-success-400',
  warning: 'bg-warning-100 dark:bg-warning-500/20 text-warning-600 dark:text-warning-400',
  error: 'bg-error-100 dark:bg-error-500/20 text-error-600 dark:text-error-400',
  blue: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400',
};

export function ModeratorStatsCard({
  label,
  value,
  description,
  icon: Icon,
  variant = 'brand',
  trend,
}: ModeratorStatsCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
          {trend && (
            <div className="mt-2">
              <span className={`inline-flex items-center text-xs font-medium ${
                trend.isPositive ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'
              }`}>
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg ${variantStyles[variant]} flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
