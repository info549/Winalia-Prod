"use client";

import React from 'react';
import { 
  Users, Shield, UserCog, Briefcase, Pen, Activity, 
  Clock, Mail, TrendingUp, Calendar, CheckCircle2, UserCheck 
} from 'lucide-react';

interface StaffStats {
  total: number;
  management: number;
  admin: number;
  moderator: number;
  journalist?: number;
  active?: number;
  pendingInvites?: number;
  avgLoginFrequency?: number;
}

interface EnhancedStaffStatCardsProps {
  stats: StaffStats;
  trends?: {
    total?: number;
    management?: number;
    admin?: number;
    moderator?: number;
    journalist?: number;
    active?: number;
  };
  sparklines?: {
    total?: number[];
    management?: number[];
    admin?: number[];
    moderator?: number[];
    journalist?: number[];
  };
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  subValue,
  trend,
  sparkline,
  iconColor,
  iconBg,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subValue?: string;
  trend?: number;
  sparkline?: number[];
  iconColor: string;
  iconBg: string;
}) => {
  const getColorFromClass = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'text-brand-600': '#8b5cf6',
      'text-purple-600': '#9333ea',
      'text-blue-600': '#2563eb',
      'text-cyan-600': '#0891b2',
      'text-orange-600': '#ea580c',
      'text-green-600': '#16a34a',
      'text-yellow-600': '#ca8a04',
      'text-pink-600': '#db2777',
    };
    return colorMap[colorClass] || '#8b5cf6';
  };

  const renderSparkline = (data: number[], colorClass: string) => {
    if (!data || data.length === 0) return null;
    
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const width = 100;
    const height = 100;
    const barCount = data.length;
    const barWidth = width / barCount;
    const gap = 1.5;
    const actualBarWidth = barWidth - gap;
    const baseColor = getColorFromClass(colorClass);

    return (
      <svg className="w-full h-10 mt-3" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {data.map((value, index) => {
          const barHeight = ((value - min) / range) * 85;
          const x = index * barWidth + gap / 2;
          const y = height - barHeight - 5;
          const positionOpacity = 0.5 + (index / barCount) * 0.5;
          
          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={actualBarWidth}
              height={barHeight}
              fill={baseColor}
              opacity={positionOpacity}
              rx="1.5"
              className="transition-all duration-300"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} group-hover:scale-110 transition-transform`}>
              <Icon className={`h-5 w-5 ${iconColor}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
            </div>
          </div>
          {subValue && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{subValue}</p>
          )}
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <span className={`text-xs font-medium ${trend >= 0 ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'}`}>
                {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">vs last period</span>
            </div>
          )}
        </div>
      </div>
      {sparkline && sparkline.length > 0 && renderSparkline(sparkline, iconColor)}
    </div>
  );
};

export default function EnhancedStaffStatCards({ 
  stats, 
  trends = {}, 
  sparklines = {} 
}: EnhancedStaffStatCardsProps) {
  const activePercentage = stats.total > 0 ? Math.round((stats.active || 0) / stats.total * 100) : 0;
  const inactiveCount = stats.total - (stats.active || 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Team Size */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
            <Users className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          </div>
          {trends.total !== undefined && (
            <span className={`text-sm font-medium ${trends.total >= 0 ? 'text-success-600' : 'text-error-600'}`}>
              {trends.total >= 0 ? '+' : ''}{trends.total}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Team Size</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stats.total}</p>
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-success-500"></div>
            <span>{stats.active || 0} active</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <span>{inactiveCount} inactive</span>
          </div>
        </div>
      </div>

      {/* Team Activity Rate */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-success-100 dark:bg-success-500/20 flex items-center justify-center">
            <Activity className="w-6 h-6 text-success-600 dark:text-success-400" />
          </div>
          {trends.active !== undefined && (
            <span className={`text-sm font-medium ${trends.active >= 0 ? 'text-success-600' : 'text-error-600'}`}>
              {trends.active >= 0 ? '+' : ''}{trends.active}%
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Activity Rate</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{activePercentage}%</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {stats.active || 0} staff active in last 7 days
        </p>
      </div>

      {/* Role Distribution Summary */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center">
            <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">Team Composition</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Management</span>
            <span className="font-semibold text-gray-900 dark:text-white">{stats.management}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Admins</span>
            <span className="font-semibold text-gray-900 dark:text-white">{stats.admin}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Moderators</span>
            <span className="font-semibold text-gray-900 dark:text-white">{stats.moderator}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Journalists</span>
            <span className="font-semibold text-gray-900 dark:text-white">{stats.journalist || 0}</span>
          </div>
        </div>
      </div>

      {/* Pending Actions */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-500/20 flex items-center justify-center">
            <Mail className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
        </div>
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Pending Invitations</h3>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stats.pendingInvites || 0}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Awaiting acceptance
        </p>
      </div>
    </div>
  );
}
