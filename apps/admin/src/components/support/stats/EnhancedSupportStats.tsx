"use client";

import React from 'react';
import { 
  Ticket, Clock, CheckCircle2, TrendingUp, 
  AlertCircle, Timer, Star, Target 
} from 'lucide-react';

interface SupportStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  avgResponseTime?: number;
  avgResolutionTime?: number;
  satisfactionScore?: number;
  slaCompliance?: number;
}

interface EnhancedSupportStatsProps {
  stats: SupportStats;
  trends?: {
    total?: number;
    open?: number;
    inProgress?: number;
    resolved?: number;
    responseTime?: number;
    resolutionTime?: number;
  };
}

export default function EnhancedSupportStats({ 
  stats, 
  trends = {} 
}: EnhancedSupportStatsProps) {
  const resolvedPercentage = stats.total > 0 
    ? Math.round((stats.resolved / stats.total) * 100) 
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Tickets */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
            <Ticket className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          </div>
          {trends.total !== undefined && (
            <span className={`text-sm font-medium ${trends.total >= 0 ? 'text-success-600' : 'text-error-600'}`}>
              {trends.total >= 0 ? '+' : ''}{trends.total}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Tickets</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stats.total}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          All time tickets
        </p>
      </div>

      {/* Open Tickets */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-warning-100 dark:bg-warning-500/20 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-warning-600 dark:text-warning-400" />
          </div>
          {trends.open !== undefined && (
            <span className={`text-sm font-medium ${trends.open <= 0 ? 'text-success-600' : 'text-warning-600'}`}>
              {trends.open >= 0 ? '+' : ''}{trends.open}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Open Tickets</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stats.open}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Awaiting response
        </p>
      </div>

      {/* In Progress */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          {trends.inProgress !== undefined && (
            <span className={`text-sm font-medium ${trends.inProgress >= 0 ? 'text-blue-600' : 'text-success-600'}`}>
              {trends.inProgress >= 0 ? '+' : ''}{trends.inProgress}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">In Progress</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stats.inProgress}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Being handled
        </p>
      </div>

      {/* Resolved Tickets */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-success-100 dark:bg-success-500/20 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-success-600 dark:text-success-400" />
          </div>
          {trends.resolved !== undefined && (
            <span className={`text-sm font-medium ${trends.resolved >= 0 ? 'text-success-600' : 'text-error-600'}`}>
              {trends.resolved >= 0 ? '+' : ''}{trends.resolved}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Resolved</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stats.resolved}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {resolvedPercentage}% resolution rate
        </p>
      </div>

      {/* Average Response Time */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center">
            <Timer className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          {trends.responseTime !== undefined && (
            <span className={`text-sm font-medium ${trends.responseTime <= 0 ? 'text-success-600' : 'text-error-600'}`}>
              {trends.responseTime >= 0 ? '+' : ''}{trends.responseTime}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Response Time</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {stats.avgResponseTime || 0}m
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          First response time
        </p>
      </div>

      {/* Average Resolution Time */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          {trends.resolutionTime !== undefined && (
            <span className={`text-sm font-medium ${trends.resolutionTime <= 0 ? 'text-success-600' : 'text-error-600'}`}>
              {trends.resolutionTime >= 0 ? '+' : ''}{trends.resolutionTime}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Resolution Time</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {stats.avgResolutionTime || 0}h
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Time to resolve
        </p>
      </div>

      {/* Customer Satisfaction */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-500/20 flex items-center justify-center">
            <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Satisfaction Score</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {stats.satisfactionScore || 0}%
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Customer satisfaction
        </p>
      </div>

      {/* SLA Compliance */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center">
            <Target className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">SLA Compliance</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {stats.slaCompliance || 0}%
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Meeting SLA targets
        </p>
      </div>
    </div>
  );
}
