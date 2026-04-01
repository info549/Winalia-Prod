import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';
import { DollarSign, Gamepad2, ShoppingBag, Crown, Gift, ArrowUpFromLine } from 'lucide-react';
import type { EnhancedProfitSummary } from '@/lib/finance/profitCalculations';

interface EnhancedProfitSummaryCardsProps {
  summary: EnhancedProfitSummary;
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
  value: string;
  subValue?: string;
  trend?: number;
  sparkline?: number[];
  iconColor: string;
  iconBg: string;
}) => {
  const getColorFromClass = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'text-success-600': '#16a34a',
      'text-success-400': '#4ade80',
      'text-brand-600': '#8b5cf6',
      'text-brand-400': '#a78bfa',
      'text-warning-600': '#ea580c',
      'text-warning-400': '#fb923c',
      'text-pink-600': '#db2777',
      'text-pink-400': '#f9a8d4',
      'text-blue-600': '#2563eb',
      'text-blue-400': '#60a5fa',
      'text-purple-600': '#9333ea',
      'text-purple-400': '#c084fc',
      'text-emerald-600': '#059669',
      'text-emerald-400': '#34d399',
      'text-indigo-600': '#4f46e5',
      'text-indigo-400': '#818cf8',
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

export function EnhancedProfitSummaryCards({ summary }: EnhancedProfitSummaryCardsProps) {
  // Calculate average transaction value from sparkline data
  const totalTransactions = summary.totalSparkline.reduce((sum, val) => sum + val, 0);
  const avgTransaction = totalTransactions > 0 ? summary.totalProfits / totalTransactions : 0;
  
  return (
    <>
      <GridWrapper preset="stats">
        <StatCard
          icon={DollarSign}
          label="Total Profits"
          value={`${summary.totalProfits.toFixed(2)} W`}
          subValue="All revenue streams"
          trend={summary.totalTrend}
          sparkline={summary.totalSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        
        <StatCard
          icon={Gamepad2}
          label="Match Commission"
          value={`${summary.matchProfits.toFixed(2)} W`}
          subValue="5% of wagers"
          trend={summary.matchTrend}
          sparkline={summary.matchSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        
        <StatCard
          icon={ShoppingBag}
          label="Shop Sales"
          value={`${summary.shopProfits.toFixed(2)} W`}
          subValue="100% profit"
          trend={summary.shopTrend}
          sparkline={summary.shopSparkline}
          iconColor="text-purple-600 dark:text-purple-400"
          iconBg="bg-purple-100 dark:bg-purple-500/20"
        />
        
        <StatCard
          icon={Crown}
          label="Premium Subscriptions"
          value={`${summary.premiumProfits.toFixed(2)} W`}
          subValue="100% profit"
          trend={summary.premiumTrend}
          sparkline={summary.premiumSparkline}
          iconColor="text-warning-600 dark:text-warning-400"
          iconBg="bg-warning-100 dark:bg-warning-500/20"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          icon={Gift}
          label="Tips Revenue"
          value={`${summary.tipProfits.toFixed(2)} W`}
          subValue="0-10% variable fee"
          trend={summary.tipTrend}
          sparkline={summary.tipSparkline}
          iconColor="text-pink-600 dark:text-pink-400"
          iconBg="bg-pink-100 dark:bg-pink-500/20"
        />
        
        <StatCard
          icon={ArrowUpFromLine}
          label="Withdrawal Fees"
          value={`${summary.transactionProfits.toFixed(2)} W`}
          subValue="Transaction fees"
          trend={summary.transactionTrend}
          sparkline={summary.transactionSparkline}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-100 dark:bg-blue-500/20"
        />
        
        <StatCard
          icon={DollarSign}
          label="Avg Transaction"
          value={`${avgTransaction.toFixed(2)} W`}
          subValue="Per transaction"
          trend={summary.totalTrend}
          sparkline={summary.totalSparkline}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-100 dark:bg-emerald-500/20"
        />
        
        <StatCard
          icon={DollarSign}
          label="Revenue Growth"
          value={`${summary.totalTrend >= 0 ? '+' : ''}${summary.totalTrend.toFixed(1)}%`}
          subValue="vs last period"
          trend={summary.totalTrend}
          sparkline={summary.totalSparkline}
          iconColor="text-indigo-600 dark:text-indigo-400"
          iconBg="bg-indigo-100 dark:bg-indigo-500/20"
        />
      </GridWrapper>
    </>
  );
}
