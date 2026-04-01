"use client";

import React from 'react';
import { Activity, LogIn, Clock, Zap, TrendingUp, UserCheck, Calendar, BarChart3 } from 'lucide-react';

interface StaffActivityMetricsProps {
  metrics?: {
    activeToday: number;
    activeThisWeek: number;
    avgSessionDuration: number;
    totalLogins: number;
    peakActivityHour: string;
  };
}

export default function StaffActivityMetrics({ metrics }: StaffActivityMetricsProps) {
  const defaultMetrics = {
    activeToday: 0,
    activeThisWeek: 0,
    avgSessionDuration: 0,
    totalLogins: 0,
    peakActivityHour: 'N/A',
  };

  const data = metrics || defaultMetrics;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Active Today */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-success-100 dark:bg-success-500/20 flex items-center justify-center">
            <UserCheck className="w-6 h-6 text-success-600 dark:text-success-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Active Today</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{data.activeToday}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Staff members logged in today
        </p>
      </div>

      {/* Active This Week */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
            <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Active This Week</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{data.activeThisWeek}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Staff active in last 7 days
        </p>
      </div>

      {/* Total Logins */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center">
            <LogIn className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Logins</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{data.totalLogins}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Last 30 days
        </p>
      </div>

      {/* Avg Session Duration */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Session</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{data.avgSessionDuration}m</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Average duration
        </p>
      </div>

      {/* Peak Activity Hour */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-cyan-500/20 flex items-center justify-center">
            <Zap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Peak Activity</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{data.peakActivityHour}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Most active hour
        </p>
      </div>

      {/* Engagement Score */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Engagement Score</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {data.activeThisWeek > 0 ? Math.round((data.activeToday / data.activeThisWeek) * 100) : 0}%
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Daily vs weekly activity
        </p>
      </div>
    </div>
  );
}
