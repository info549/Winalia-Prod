import React from 'react';
import { Wallet, Clock, CheckCircle, XCircle, DollarSign, Calendar, TrendingUp, Percent } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface EnhancedWithdrawalStats {
  totalWithdrawals: number;
  totalTrend: number;
  totalSparkline: number[];
  pendingReview: number;
  pendingTrend: number;
  pendingSparkline: number[];
  approvedWithdrawals: number;
  approvedTrend: number;
  approvedSparkline: number[];
  rejected: number;
  rejectedTrend: number;
  rejectedSparkline: number[];
  totalVolume: number;
  volumeTrend: number;
  volumeSparkline: number[];
  thisWeek: number;
  weekTrend: number;
  weekSparkline: number[];
  avgWithdrawal: number;
  avgTrend: number;
  avgSparkline: number[];
  approvalRate: number;
  rateTrend: number;
  rateSparkline: number[];
}

interface EnhancedWithdrawalStatsProps {
  stats: EnhancedWithdrawalStats;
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
      'text-purple-600': '#9333ea',
      'text-purple-400': '#c084fc',
      'text-orange-600': '#ea580c',
      'text-orange-400': '#fb923c',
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

export function EnhancedWithdrawalStats({ stats }: EnhancedWithdrawalStatsProps) {
  return (
    <>
      <GridWrapper preset="stats">
        <StatCard
          icon={Wallet}
          label="Total Withdrawals"
          value={stats.totalWithdrawals.toLocaleString()}
          subValue={`${stats.approvedWithdrawals.toLocaleString()} approved`}
          trend={stats.totalTrend}
          sparkline={stats.totalSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        <StatCard
          icon={Clock}
          label="Pending Review"
          value={stats.pendingReview.toLocaleString()}
          subValue="Awaiting approval"
          trend={stats.pendingTrend}
          sparkline={stats.pendingSparkline}
          iconColor="text-warning-600 dark:text-warning-400"
          iconBg="bg-warning-100 dark:bg-warning-500/20"
        />
        <StatCard
          icon={CheckCircle}
          label="Approved"
          value={stats.approvedWithdrawals.toLocaleString()}
          subValue="Successfully processed"
          trend={stats.approvedTrend}
          sparkline={stats.approvedSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <StatCard
          icon={XCircle}
          label="Rejected"
          value={stats.rejected.toLocaleString()}
          subValue="Declined requests"
          trend={stats.rejectedTrend}
          sparkline={stats.rejectedSparkline}
          iconColor="text-error-600 dark:text-error-400"
          iconBg="bg-error-100 dark:bg-error-500/20"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          icon={DollarSign}
          label="Total Volume"
          value={`€${stats.totalVolume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subValue="All withdrawals"
          trend={stats.volumeTrend}
          sparkline={stats.volumeSparkline}
          iconColor="text-purple-600 dark:text-purple-400"
          iconBg="bg-purple-100 dark:bg-purple-500/20"
        />
        <StatCard
          icon={Calendar}
          label="This Week"
          value={stats.thisWeek.toLocaleString()}
          subValue="Last 7 days"
          trend={stats.weekTrend}
          sparkline={stats.weekSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        <StatCard
          icon={TrendingUp}
          label="Average Withdrawal"
          value={`€${stats.avgWithdrawal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subValue="Per transaction"
          trend={stats.avgTrend}
          sparkline={stats.avgSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        <StatCard
          icon={Percent}
          label="Approval Rate"
          value={`${stats.approvalRate.toFixed(1)}%`}
          subValue="Approved vs total"
          trend={stats.rateTrend}
          sparkline={stats.rateSparkline}
          iconColor="text-orange-600 dark:text-orange-400"
          iconBg="bg-orange-100 dark:bg-orange-500/20"
        />
      </GridWrapper>
    </>
  );
}
