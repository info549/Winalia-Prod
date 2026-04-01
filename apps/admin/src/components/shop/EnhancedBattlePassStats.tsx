'use client';

import React from 'react';
import { Trophy, Users, DollarSign, Calendar, TrendingUp, Gift } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface BattlePassStats {
  currentSeason: number;
  seasonTrend: number;
  seasonSparkline: number[];
  activePasses: number;
  passesTrend: number;
  passesSparkline: number[];
  totalRevenue: number;
  revenueTrend: number;
  revenueSparkline: number[];
  daysRemaining: number;
  daysTrend: number;
  daysSparkline: number[];
  completionRate: number;
  completionTrend: number;
  completionSparkline: number[];
  totalRewards: number;
  rewardsTrend: number;
  rewardsSparkline: number[];
}

interface EnhancedBattlePassStatsProps {
  stats: BattlePassStats;
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  trend,
  sparkline,
  iconColor,
  iconBg,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: number;
  sparkline?: number[];
  iconColor: string;
  iconBg: string;
}) => {
  const getColorFromClass = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'text-purple-600': '#9333ea',
      'text-pink-600': '#db2777',
      'text-blue-600': '#2563eb',
      'text-orange-600': '#ea580c',
      'text-success-600': '#16a34a',
    };
    return colorMap[colorClass] || '#9333ea';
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
              rx="1"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div className="rounded-xl border border-border-color bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs sm:text-sm font-medium text-text-color-secondary">{label}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold text-text-color">{value}</p>
          {trend !== undefined && (
            <div className="mt-2 flex items-center gap-1">
              <span className={`text-sm font-medium ${trend >= 0 ? 'text-success-600' : 'text-error-600'}`}>
                {trend >= 0 ? '+' : ''}{trend}%
              </span>
              <span className="text-xs text-text-color-muted">vs last season</span>
            </div>
          )}
        </div>
        <div className={`rounded-lg ${iconBg} p-2.5 sm:p-3`}>
          <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${iconColor}`} />
        </div>
      </div>
      {sparkline && renderSparkline(sparkline, iconColor)}
    </div>
  );
};

export function EnhancedBattlePassStats({ stats }: EnhancedBattlePassStatsProps) {
  return (
    <GridWrapper preset="wide">
      <StatCard
        icon={Trophy}
        label="Current Season"
        value={`Season ${stats.currentSeason}`}
        trend={stats.seasonTrend}
        sparkline={stats.seasonSparkline}
        iconColor="text-purple-600"
        iconBg="bg-purple-100 dark:bg-purple-900/20"
      />
      
      <StatCard
        icon={Users}
        label="Active Passes"
        value={stats.activePasses.toLocaleString()}
        trend={stats.passesTrend}
        sparkline={stats.passesSparkline}
        iconColor="text-pink-600"
        iconBg="bg-pink-100 dark:bg-pink-900/20"
      />
      
      <StatCard
        icon={DollarSign}
        label="Total Revenue"
        value={`$${stats.totalRevenue.toLocaleString()}`}
        trend={stats.revenueTrend}
        sparkline={stats.revenueSparkline}
        iconColor="text-success-600"
        iconBg="bg-success-100 dark:bg-success-900/20"
      />
      
      <StatCard
        icon={Calendar}
        label="Days Remaining"
        value={stats.daysRemaining}
        trend={stats.daysTrend}
        sparkline={stats.daysSparkline}
        iconColor="text-blue-600"
        iconBg="bg-blue-100 dark:bg-blue-900/20"
      />
      
      <StatCard
        icon={TrendingUp}
        label="Completion Rate"
        value={`${stats.completionRate}%`}
        trend={stats.completionTrend}
        sparkline={stats.completionSparkline}
        iconColor="text-orange-600"
        iconBg="bg-orange-100 dark:bg-orange-900/20"
      />
      
      <StatCard
        icon={Gift}
        label="Total Rewards"
        value={stats.totalRewards.toLocaleString()}
        trend={stats.rewardsTrend}
        sparkline={stats.rewardsSparkline}
        iconColor="text-purple-600"
        iconBg="bg-purple-100 dark:bg-purple-900/20"
      />
    </GridWrapper>
  );
}
