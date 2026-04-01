import React from 'react';
import Link from 'next/link';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface EnhancedStatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'brand' | 'blue' | 'orange';
  href?: string;
  sparklineData?: number[];
}

export function EnhancedStatCard({
  label,
  value,
  icon: Icon,
  trend,
  description,
  variant = 'default',
  href,
  sparklineData,
}: EnhancedStatCardProps) {
  const variantStyles = {
    default: {
      bg: 'bg-white dark:bg-gray-900',
      iconBg: 'bg-gray-100 dark:bg-gray-800',
      iconColor: 'text-gray-600 dark:text-gray-400',
      valueColor: 'text-gray-900 dark:text-white',
      border: 'border-gray-200 dark:border-gray-800',
    },
    success: {
      bg: 'bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20',
      iconBg: 'bg-success-100 dark:bg-success-500/20',
      iconColor: 'text-success-600 dark:text-success-400',
      valueColor: 'text-success-700 dark:text-success-300',
      border: 'border-success-200 dark:border-success-800',
    },
    warning: {
      bg: 'bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20',
      iconBg: 'bg-warning-100 dark:bg-warning-500/20',
      iconColor: 'text-warning-600 dark:text-warning-400',
      valueColor: 'text-warning-700 dark:text-warning-300',
      border: 'border-warning-200 dark:border-warning-800',
    },
    error: {
      bg: 'bg-gradient-to-br from-error-50 to-error-100 dark:from-error-900/20 dark:to-error-800/20',
      iconBg: 'bg-error-100 dark:bg-error-500/20',
      iconColor: 'text-error-600 dark:text-error-400',
      valueColor: 'text-error-700 dark:text-error-300',
      border: 'border-error-200 dark:border-error-800',
    },
    brand: {
      bg: 'bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-900/20 dark:to-brand-800/20',
      iconBg: 'bg-brand-100 dark:bg-brand-500/20',
      iconColor: 'text-brand-600 dark:text-brand-400',
      valueColor: 'text-brand-700 dark:text-brand-300',
      border: 'border-brand-200 dark:border-brand-800',
    },
    blue: {
      bg: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20',
      iconBg: 'bg-blue-100 dark:bg-blue-500/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      valueColor: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-800',
    },
    orange: {
      bg: 'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20',
      iconBg: 'bg-orange-100 dark:bg-orange-500/20',
      iconColor: 'text-orange-600 dark:text-orange-400',
      valueColor: 'text-orange-700 dark:text-orange-300',
      border: 'border-orange-200 dark:border-orange-800',
    },
  };

  const styles = variantStyles[variant];

  const renderSparkline = () => {
    if (!sparklineData || sparklineData.length === 0) return null;

    const max = Math.max(...sparklineData);
    const min = Math.min(...sparklineData);
    const range = max - min || 1;
    const barWidth = 100 / sparklineData.length;
    const barGap = barWidth * 0.3;
    const actualBarWidth = barWidth - barGap;

    // Color mapping based on variant
    const colorSchemes = {
      success: { start: '#10b981', end: '#059669' },
      warning: { start: '#f59e0b', end: '#d97706' },
      error: { start: '#ef4444', end: '#dc2626' },
      brand: { start: '#8b5cf6', end: '#7c3aed' },
      blue: { start: '#3b82f6', end: '#2563eb' },
      orange: { start: '#f97316', end: '#ea580c' },
      default: { start: '#6b7280', end: '#4b5563' },
    };

    const colors = colorSchemes[variant] || colorSchemes.default;

    return (
      <svg className="w-full h-10 mt-3" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          {sparklineData.map((_, index) => {
            const gradientId = `gradient-${variant}-${index}-${Math.random().toString(36).substr(2, 9)}`;
            return (
              <linearGradient key={gradientId} id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={colors.start} stopOpacity="0.9" />
                <stop offset="100%" stopColor={colors.end} stopOpacity="0.6" />
              </linearGradient>
            );
          })}
        </defs>
        {/* Render vertical bars with dynamic colors */}
        {sparklineData.map((value, index) => {
          const barHeight = ((value - min) / range) * 85;
          const x = index * barWidth + barGap / 2;
          const y = 100 - barHeight - 5;
          const gradientId = `gradient-${variant}-${index}-${Math.random().toString(36).substr(2, 9)}`;
          
          // Determine bar color based on trend
          const prevValue = index > 0 ? sparklineData[index - 1] : value;
          const isIncreasing = value >= prevValue;
          
          // Use different opacity for increasing vs decreasing
          const opacity = isIncreasing ? 1 : 0.7;
          
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={actualBarWidth}
                height={barHeight}
                fill={isIncreasing ? colors.start : colors.end}
                rx="1.5"
                opacity={opacity}
                className="transition-all duration-500 ease-out"
                style={{
                  animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
                }}
              />
            </g>
          );
        })}
      </svg>
    );
  };

  const card = (
    <div
      className={`rounded-2xl border ${styles.border} ${styles.bg} p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group ${
        href ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {label}
          </p>
          <div className="flex items-baseline gap-3 mt-2">
            <p className={`text-3xl font-bold ${styles.valueColor}`}>
              {value}
            </p>
            {trend && (
              <div className={`flex items-center gap-1 text-sm font-semibold ${
                trend.isPositive
                  ? 'text-success-600 dark:text-success-400'
                  : 'text-error-600 dark:text-error-400'
              }`}>
                {trend.isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{Math.abs(trend.value)}%</span>
              </div>
            )}
          </div>
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {description}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-3 ${styles.iconBg} group-hover:scale-110 transition-transform`}>
          <Icon className={`w-6 h-6 ${styles.iconColor}`} />
        </div>
      </div>
      {renderSparkline()}
    </div>
  );

  if (href) {
    return <Link href={href}>{card}</Link>;
  }

  return card;
}
