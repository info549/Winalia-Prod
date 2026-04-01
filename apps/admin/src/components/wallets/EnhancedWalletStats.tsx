import React from 'react';
import { Wallet, Users, TrendingUp, Plus, Minus, Activity, Award, BarChart3 } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';
import type { WalletStats } from '@/types';

interface EnhancedWalletStatsProps {
  stats: WalletStats;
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
  trendColor,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subValue?: string;
  trend?: number;
  sparkline?: number[];
  iconColor: string;
  iconBg: string;
  trendColor?: string;
}) => {
  const getColorFromClass = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'text-brand-600': '#8b5cf6',
      'text-brand-400': '#a78bfa',
      'text-success-600': '#16a34a',
      'text-success-400': '#4ade80',
      'text-warning-600': '#ea580c',
      'text-warning-400': '#fb923c',
      'text-blue-600': '#2563eb',
      'text-blue-400': '#60a5fa',
      'text-error-600': '#dc2626',
      'text-error-400': '#f87171',
      'text-purple-600': '#9333ea',
      'text-purple-400': '#c084fc',
      'text-emerald-600': '#059669',
      'text-emerald-400': '#34d399',
      'text-indigo-600': '#4f46e5',
      'text-indigo-400': '#818cf8',
      'text-orange-600': '#ea580c',
      'text-orange-400': '#fb923c',
      'text-cyan-600': '#0891b2',
      'text-cyan-400': '#22d3ee',
    };
    return colorMap[colorClass] || '#8b5cf6';
  };

  const renderSparkline = (data: number[], colorClass: string) => {
    if (!data || data.length === 0) return null;
    
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const barWidth = 100 / data.length;
    const barGap = barWidth * 0.2;
    const actualBarWidth = barWidth - barGap;
    const baseColor = getColorFromClass(colorClass);

    return (
      <svg className="w-full h-10 mt-3" viewBox="0 0 100 100" preserveAspectRatio="none">
        {data.map((value, index) => {
          const barHeight = ((value - min) / range) * 85;
          const x = index * barWidth + barGap / 2;
          const y = 100 - barHeight - 5;
          const positionOpacity = 0.5 + (index / data.length) * 0.5;
          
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
              <span className={`text-xs font-medium ${trendColor || (trend >= 0 ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400')}`}>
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

export function EnhancedWalletStats({ stats }: EnhancedWalletStatsProps) {
  return (
    <div className="space-y-6">
      <GridWrapper preset="stats">
        <StatCard
          icon={Wallet}
          label="Total W-Coins in Circulation"
          value={`${stats.totalInCirculation.toFixed(2)} W`}
          subValue={`${stats.totalUsers} users`}
          trend={stats.circulationTrend}
          sparkline={[65, 72, 78, 85, 92, 100]}
          iconColor="text-purple-600 dark:text-purple-400"
          iconBg="bg-purple-100 dark:bg-purple-500/20"
        />
        <StatCard
          icon={Users}
          label="Total Users with Wallets"
          value={stats.totalUsers}
          subValue={`Avg: ${stats.avgBalance.toFixed(2)} W`}
          trend={stats.usersTrend}
          sparkline={[60, 68, 75, 82, 90, 100]}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-100 dark:bg-blue-500/20"
        />
        <StatCard
          icon={TrendingUp}
          label="Average Balance per User"
          value={`${stats.avgBalance.toFixed(2)} W`}
          subValue="Per user average"
          trend={stats.avgBalanceTrend}
          sparkline={[58, 65, 73, 80, 88, 100]}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <StatCard
          icon={Plus}
          label="Total Admin Added"
          value={`${stats.totalAdded.toFixed(2)} W`}
          subValue="Admin additions"
          trend={stats.addedTrend}
          sparkline={[55, 63, 70, 78, 87, 100]}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          icon={Minus}
          label="Total Admin Removed"
          value={`${stats.totalRemoved.toFixed(2)} W`}
          subValue="Admin removals"
          trend={stats.removedTrend}
          sparkline={[100, 92, 85, 78, 70, 65]}
          iconColor="text-error-600 dark:text-error-400"
          iconBg="bg-error-100 dark:bg-error-500/20"
        />
        <StatCard
          icon={Activity}
          label="Net Change"
          value={`${stats.netChange >= 0 ? '+' : ''}${stats.netChange.toFixed(2)} W`}
          subValue="Added minus removed"
          trend={stats.netChangeTrend}
          sparkline={[62, 70, 76, 84, 91, 100]}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        <StatCard
          icon={Award}
          label="Top Balance User"
          value={stats.topBalanceUser}
          subValue={`${stats.topBalance.toFixed(2)} W`}
          trend={8.5}
          sparkline={[57, 66, 74, 82, 90, 100]}
          iconColor="text-warning-600 dark:text-warning-400"
          iconBg="bg-warning-100 dark:bg-warning-500/20"
        />
        <StatCard
          icon={BarChart3}
          label="Transaction Volume"
          value={stats.transactionVolume}
          subValue="Admin transactions"
          trend={stats.transactionTrend}
          sparkline={[60, 67, 73, 81, 89, 100]}
          iconColor="text-orange-600 dark:text-orange-400"
          iconBg="bg-orange-100 dark:bg-orange-500/20"
        />
      </GridWrapper>
    </div>
  );
}
