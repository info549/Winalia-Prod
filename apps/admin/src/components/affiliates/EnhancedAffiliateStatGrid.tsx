import React from 'react';
import { Users, MousePointerClick, UserPlus, DollarSign, TrendingUp, Wallet, Percent, Target } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';
import { formatCurrency } from '@/lib/utils';

interface EnhancedAffiliateStats {
  totalAffiliates: number;
  totalTrend: number;
  totalSparkline: number[];
  activeAffiliates: number;
  totalClicks: number;
  clicksTrend: number;
  clicksSparkline: number[];
  clicksThisWeek: number;
  totalSignups: number;
  signupsTrend: number;
  signupsSparkline: number[];
  signupsThisWeek: number;
  totalRevenue: number;
  revenueTrend: number;
  revenueSparkline: number[];
  revenueThisMonth: number;
  totalCommissionPaid: number;
  commissionTrend: number;
  commissionSparkline: number[];
  commissionThisMonth: number;
  platformRevenue: number;
  platformRevenueTrend: number;
  platformRevenueSparkline: number[];
  avgCommissionRate: number;
  commissionRateTrend: number;
  commissionRateSparkline: number[];
  conversionRate: number;
  conversionTrend: number;
  conversionSparkline: number[];
}

interface EnhancedAffiliateStatGridProps {
  stats: EnhancedAffiliateStats;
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

export function EnhancedAffiliateStatGrid({ stats }: EnhancedAffiliateStatGridProps) {
  return (
    <>
      <GridWrapper preset="stats">
        <StatCard
          icon={Users}
          label="Total Affiliates"
          value={stats.totalAffiliates.toLocaleString()}
          subValue={`${stats.activeAffiliates} active`}
          trend={stats.totalTrend}
          sparkline={stats.totalSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        <StatCard
          icon={MousePointerClick}
          label="Total Clicks"
          value={stats.totalClicks.toLocaleString()}
          subValue={`${stats.clicksThisWeek.toLocaleString()} this week`}
          trend={stats.clicksTrend}
          sparkline={stats.clicksSparkline}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-100 dark:bg-blue-500/20"
        />
        <StatCard
          icon={UserPlus}
          label="Total Signups"
          value={stats.totalSignups.toLocaleString()}
          subValue={`${stats.signupsThisWeek.toLocaleString()} this week`}
          trend={stats.signupsTrend}
          sparkline={stats.signupsSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          subValue={`${formatCurrency(stats.revenueThisMonth)} this month`}
          trend={stats.revenueTrend}
          sparkline={stats.revenueSparkline}
          iconColor="text-warning-600 dark:text-warning-400"
          iconBg="bg-warning-100 dark:bg-warning-500/20"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          icon={Wallet}
          label="Commission Paid"
          value={formatCurrency(stats.totalCommissionPaid)}
          subValue={`${formatCurrency(stats.commissionThisMonth)} this month`}
          trend={stats.commissionTrend}
          sparkline={stats.commissionSparkline}
          iconColor="text-orange-600 dark:text-orange-400"
          iconBg="bg-orange-100 dark:bg-orange-500/20"
        />
        <StatCard
          icon={TrendingUp}
          label="Platform Revenue"
          value={formatCurrency(stats.platformRevenue)}
          subValue="After commissions"
          trend={stats.platformRevenueTrend}
          sparkline={stats.platformRevenueSparkline}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-100 dark:bg-emerald-500/20"
        />
        <StatCard
          icon={Percent}
          label="Avg. Commission Rate"
          value={`${stats.avgCommissionRate.toFixed(1)}%`}
          subValue="Overall rate"
          trend={stats.commissionRateTrend}
          sparkline={stats.commissionRateSparkline}
          iconColor="text-purple-600 dark:text-purple-400"
          iconBg="bg-purple-100 dark:bg-purple-500/20"
        />
        <StatCard
          icon={Target}
          label="Conversion Rate"
          value={`${stats.conversionRate.toFixed(1)}%`}
          subValue="Clicks to signups"
          trend={stats.conversionTrend}
          sparkline={stats.conversionSparkline}
          iconColor="text-cyan-600 dark:text-cyan-400"
          iconBg="bg-cyan-100 dark:bg-cyan-500/20"
        />
      </GridWrapper>
    </>
  );
}
