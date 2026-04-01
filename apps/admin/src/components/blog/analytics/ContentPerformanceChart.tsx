"use client";

import React from 'react';
import { TrendingUp, TrendingDown, Eye, Heart, MessageCircle, Share2 } from 'lucide-react';

interface ContentMetric {
  label: string;
  value: number;
  change: number;
  trend: number[];
  icon: React.ElementType;
  color: string;
}

interface ContentPerformanceChartProps {
  data?: ContentMetric[];
}

export default function ContentPerformanceChart({ data }: ContentPerformanceChartProps) {
  // Mock data if none provided
  const metrics: ContentMetric[] = data || [
    {
      label: 'Total Views',
      value: 45280,
      change: 12.5,
      trend: [3200, 3800, 4100, 3900, 4500, 4800, 5200],
      icon: Eye,
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Engagement Rate',
      value: 8.4,
      change: 5.2,
      trend: [7.2, 7.5, 7.8, 8.0, 8.1, 8.3, 8.4],
      icon: Heart,
      color: 'text-pink-600 dark:text-pink-400',
    },
    {
      label: 'Comments',
      value: 1247,
      change: -3.1,
      trend: [180, 195, 210, 185, 175, 170, 165],
      icon: MessageCircle,
      color: 'text-purple-600 dark:text-purple-400',
    },
    {
      label: 'Shares',
      value: 892,
      change: 18.7,
      trend: [95, 110, 105, 120, 135, 140, 155],
      icon: Share2,
      color: 'text-green-600 dark:text-green-400',
    },
  ];

  const renderSparkline = (trend: number[], color: string) => {
    const max = Math.max(...trend);
    const min = Math.min(...trend);
    const range = max - min || 1;
    const width = 100;
    const height = 40;
    const barWidth = width / trend.length;
    const gap = barWidth * 0.2;
    const actualBarWidth = barWidth - gap;

    const getColorValue = (colorClass: string): string => {
      const colorMap: Record<string, string> = {
        'text-blue-600 dark:text-blue-400': '#2563eb',
        'text-pink-600 dark:text-pink-400': '#db2777',
        'text-purple-600 dark:text-purple-400': '#9333ea',
        'text-green-600 dark:text-green-400': '#16a34a',
      };
      return colorMap[colorClass] || '#8b5cf6';
    };

    return (
      <svg className="w-full h-10" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {trend.map((val, index) => {
          const barHeight = ((val - min) / range) * 30;
          const x = index * barWidth + gap / 2;
          const y = height - barHeight - 5;
          const opacity = 0.5 + (index / trend.length) * 0.5;

          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={actualBarWidth}
              height={barHeight}
              fill={getColorValue(color)}
              opacity={opacity}
              rx="1.5"
              className="transition-all duration-300"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Content Performance
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Last 7 days overview
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800">
          <TrendingUp className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          <span className="text-sm font-medium text-brand-700 dark:text-brand-300">
            Trending Up
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-1 group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-white dark:bg-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform ${metric.color}`}>
                <metric.icon className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1">
                {metric.change >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-success-600 dark:text-success-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-error-600 dark:text-error-400" />
                )}
                <span
                  className={`text-xs font-medium ${
                    metric.change >= 0
                      ? 'text-success-600 dark:text-success-400'
                      : 'text-error-600 dark:text-error-400'
                  }`}
                >
                  {metric.change >= 0 ? '+' : ''}
                  {metric.change}%
                </span>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                {metric.label}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {metric.label === 'Engagement Rate'
                  ? `${metric.value}%`
                  : metric.value.toLocaleString()}
              </p>
            </div>

            {renderSparkline(metric.trend, metric.color)}
          </div>
        ))}
      </div>
    </div>
  );
}
