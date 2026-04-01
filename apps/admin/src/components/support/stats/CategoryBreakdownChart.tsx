"use client";

import React from 'react';
import { HelpCircle, CreditCard, Bug, Settings, MessageSquare, Shield } from 'lucide-react';

interface CategoryData {
  category: string;
  count: number;
  percentage: number;
}

interface CategoryBreakdownChartProps {
  data?: CategoryData[];
}

export default function CategoryBreakdownChart({ data }: CategoryBreakdownChartProps) {
  const defaultData: CategoryData[] = [
    { category: 'general', count: 45, percentage: 30 },
    { category: 'billing', count: 30, percentage: 20 },
    { category: 'technical', count: 38, percentage: 25 },
    { category: 'account', count: 22, percentage: 15 },
    { category: 'feature', count: 15, percentage: 10 },
  ];

  const categoryData = data || defaultData;
  const total = categoryData.reduce((sum, item) => sum + item.count, 0);

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'general':
        return HelpCircle;
      case 'billing':
        return CreditCard;
      case 'technical':
        return Bug;
      case 'account':
        return Shield;
      case 'feature':
        return Settings;
      default:
        return MessageSquare;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'general':
        return { bg: 'bg-blue-100 dark:bg-blue-500/20', text: 'text-blue-600 dark:text-blue-400', bar: 'bg-blue-500' };
      case 'billing':
        return { bg: 'bg-green-100 dark:bg-green-500/20', text: 'text-green-600 dark:text-green-400', bar: 'bg-green-500' };
      case 'technical':
        return { bg: 'bg-red-100 dark:bg-red-500/20', text: 'text-red-600 dark:text-red-400', bar: 'bg-red-500' };
      case 'account':
        return { bg: 'bg-purple-100 dark:bg-purple-500/20', text: 'text-purple-600 dark:text-purple-400', bar: 'bg-purple-500' };
      case 'feature':
        return { bg: 'bg-orange-100 dark:bg-orange-500/20', text: 'text-orange-600 dark:text-orange-400', bar: 'bg-orange-500' };
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-500/20', text: 'text-gray-600 dark:text-gray-400', bar: 'bg-gray-500' };
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Tickets by Category
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Distribution across support categories
        </p>
      </div>

      <div className="space-y-4">
        {categoryData.map((item) => {
          const Icon = getCategoryIcon(item.category);
          const colors = getCategoryColor(item.category);
          
          return (
            <div key={item.category} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                      {item.category}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.count} tickets
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {item.percentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`${colors.bar} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-gray-600 dark:text-gray-400">Total Tickets</span>
          <span className="font-bold text-gray-900 dark:text-white">{total}</span>
        </div>
      </div>
    </div>
  );
}
