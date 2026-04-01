import React from 'react';
import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'brand' | 'blue' | 'orange';
  surface?: 'default' | 'muted';
  href?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  description,
  variant = 'default',
  surface = 'default',
  href,
}: StatCardProps) {
  const variantStyles = {
    default: 'bg-surface-alt text-text-color-secondary',
    success: 'bg-success-100 text-success-600 dark:bg-success-900/20 dark:text-success-400',
    warning: 'bg-warning-100 text-warning-600 dark:bg-warning-900/20 dark:text-warning-400',
    error: 'bg-error-100 text-error-600 dark:bg-error-900/20 dark:text-error-400',
    brand: 'bg-brand-100 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400',
    blue: 'bg-blue-light-100 text-blue-light-600 dark:bg-blue-light-500/20 dark:text-blue-light-400',
    orange: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400',
  };

  const valueStyles = {
    default: 'text-text-color',
    success: 'text-success-600 dark:text-success-400',
    warning: 'text-warning-600 dark:text-warning-400',
    error: 'text-error-600 dark:text-error-400',
    brand: 'text-brand-600 dark:text-brand-400',
    blue: 'text-blue-light-600 dark:text-blue-light-400',
    orange: 'text-orange-600 dark:text-orange-400',
  };

  const surfaceStyles = {
    default: 'bg-surface border-border-color',
    muted: 'bg-surface-alt border-border-light',
  };

  const card = (
    <div className={`rounded-xl border p-4 sm:p-5 lg:p-6 ${surfaceStyles[surface]}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs sm:text-sm font-medium text-text-color-secondary">
            {label}
          </p>
          <p className={`mt-1.5 sm:mt-2 text-2xl sm:text-3xl font-bold ${valueStyles[variant]}`}>
            {value}
          </p>
          {description && (
            <p className="mt-1 text-xs text-text-color-muted">
              {description}
            </p>
          )}
          {trend && (
            <div className="mt-2 flex items-center gap-1">
              <span
                className={`text-sm font-medium ${
                  trend.isPositive
                    ? 'text-success-600 dark:text-success-400'
                    : 'text-error-600 dark:text-error-400'
                }`}
              >
                {trend.isPositive ? '+' : ''}
                {trend.value}%
              </span>
              <span className="text-sm text-text-color-secondary">
                vs last period
              </span>
            </div>
          )}
        </div>
        <div className={`rounded-lg p-2 sm:p-3 ${variantStyles[variant]}`}>
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{card}</Link>;
  }

  return card;
}
