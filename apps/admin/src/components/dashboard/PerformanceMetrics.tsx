import React from 'react';
import { Clock, Star, Activity, Users } from 'lucide-react';

interface Metric {
  label: string;
  value: string;
  target: string;
  percentage: number;
  icon: React.ElementType;
  color: string;
}

const metrics: Metric[] = [
  {
    label: 'Avg Response Time',
    value: '2.5h',
    target: '< 3h',
    percentage: 83,
    icon: Clock,
    color: 'text-success-600 dark:text-success-400',
  },
  {
    label: 'User Satisfaction',
    value: '4.8/5',
    target: '> 4.5',
    percentage: 96,
    icon: Star,
    color: 'text-warning-600 dark:text-warning-400',
  },
  {
    label: 'Platform Uptime',
    value: '99.9%',
    target: '> 99.5%',
    percentage: 100,
    icon: Activity,
    color: 'text-success-600 dark:text-success-400',
  },
  {
    label: 'Active Sessions',
    value: '1,234',
    target: 'Real-time',
    percentage: 0,
    icon: Users,
    color: 'text-brand-600 dark:text-brand-400',
  },
];

export function PerformanceMetrics() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.label}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${metric.color}`} />
              </div>
              {metric.percentage > 0 && (
                <span className={`text-xs font-semibold ${metric.color}`}>
                  {metric.percentage}%
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              {metric.label}
            </p>
            <p className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {metric.value}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Target: {metric.target}
            </p>
            {metric.percentage > 0 && (
              <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full ${
                    metric.percentage >= 90
                      ? 'bg-success-500'
                      : metric.percentage >= 70
                      ? 'bg-warning-500'
                      : 'bg-error-500'
                  }`}
                  style={{ width: `${metric.percentage}%` }}
                ></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
