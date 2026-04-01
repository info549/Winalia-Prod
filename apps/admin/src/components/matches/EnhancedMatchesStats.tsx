import React from 'react';
import { Trophy, Clock, CheckCircle, AlertTriangle, DollarSign, TrendingUp, Percent, Calendar } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface EnhancedMatchesStats {
  totalMatches: number;
  totalTrend: number;
  totalSparkline: number[];
  inProgressMatches: number;
  inProgressTrend: number;
  inProgressSparkline: number[];
  completedMatches: number;
  completedTrend: number;
  completedSparkline: number[];
  disputedMatches: number;
  disputedTrend: number;
  disputedSparkline: number[];
  totalWagerVolume: number;
  volumeTrend: number;
  volumeSparkline: number[];
  averageWager: number;
  avgWagerTrend: number;
  avgWagerSparkline: number[];
  completionRate: number;
  rateTrend: number;
  rateSparkline: number[];
  thisWeekMatches: number;
  weekTrend: number;
  weekSparkline: number[];
}

interface EnhancedMatchesStatsProps {
  stats: EnhancedMatchesStats;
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
      'text-error-600': '#dc2626',
      'text-error-400': '#f87171',
      'text-blue-600': '#2563eb',
      'text-blue-400': '#60a5fa',
      'text-purple-600': '#9333ea',
      'text-purple-400': '#c084fc',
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

export function EnhancedMatchesStats({ stats }: EnhancedMatchesStatsProps) {
  return (
    <>
      <GridWrapper preset="stats">
        <StatCard
          icon={Trophy}
          label="Total Matches"
          value={stats.totalMatches.toLocaleString()}
          subValue={`${stats.completedMatches.toLocaleString()} completed`}
          trend={stats.totalTrend}
          sparkline={stats.totalSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        <StatCard
          icon={Clock}
          label="In Progress"
          value={stats.inProgressMatches.toLocaleString()}
          subValue="Currently active"
          trend={stats.inProgressTrend}
          sparkline={stats.inProgressSparkline}
          iconColor="text-warning-600 dark:text-warning-400"
          iconBg="bg-warning-100 dark:bg-warning-500/20"
        />
        <StatCard
          icon={CheckCircle}
          label="Completed"
          value={stats.completedMatches.toLocaleString()}
          subValue="Successfully finished"
          trend={stats.completedTrend}
          sparkline={stats.completedSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <StatCard
          icon={AlertTriangle}
          label="Disputed"
          value={stats.disputedMatches.toLocaleString()}
          subValue="Under review"
          trend={stats.disputedTrend}
          sparkline={stats.disputedSparkline}
          iconColor="text-error-600 dark:text-error-400"
          iconBg="bg-error-100 dark:bg-error-500/20"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          icon={DollarSign}
          label="Total Wager Volume"
          value={`${stats.totalWagerVolume.toLocaleString()} W`}
          subValue="All-time volume"
          trend={stats.volumeTrend}
          sparkline={stats.volumeSparkline}
          iconColor="text-purple-600 dark:text-purple-400"
          iconBg="bg-purple-100 dark:bg-purple-500/20"
        />
        <StatCard
          icon={TrendingUp}
          label="Average Wager"
          value={`${stats.averageWager.toFixed(2)} W`}
          subValue="Per match"
          trend={stats.avgWagerTrend}
          sparkline={stats.avgWagerSparkline}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-100 dark:bg-blue-500/20"
        />
        <StatCard
          icon={Percent}
          label="Completion Rate"
          value={`${stats.completionRate.toFixed(1)}%`}
          subValue="Completed vs total"
          trend={stats.rateTrend}
          sparkline={stats.rateSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <StatCard
          icon={Calendar}
          label="This Week"
          value={stats.thisWeekMatches.toLocaleString()}
          subValue="Matches created"
          trend={stats.weekTrend}
          sparkline={stats.weekSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
      </GridWrapper>
    </>
  );
}
