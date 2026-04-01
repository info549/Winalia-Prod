'use client';

import React from 'react';
import { Palette, Sparkles, Award, TrendingUp, DollarSign, Package } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';

interface CosmeticStats {
  totalCosmetics: number;
  totalTrend: number;
  totalSparkline: number[];
  nameColors: number;
  colorsTrend: number;
  colorsSparkline: number[];
  nameEffects: number;
  effectsTrend: number;
  effectsSparkline: number[];
  decorations: number;
  decorationsTrend: number;
  decorationsSparkline: number[];
  totalSales: number;
  salesTotalTrend: number;
  salesTotalSparkline: number[];
  totalRevenue: number;
  revenueTrend: number;
  revenueSparkline: number[];
}

interface EnhancedCosmeticsStatsProps {
  stats: CosmeticStats;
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
      'text-brand-600': '#8b5cf6',
      'text-brand-400': '#a78bfa',
      'text-purple-600': '#9333ea',
      'text-purple-400': '#c084fc',
      'text-blue-600': '#2563eb',
      'text-blue-400': '#60a5fa',
      'text-green-600': '#16a34a',
      'text-green-400': '#4ade80',
      'text-success-600': '#16a34a',
      'text-success-400': '#4ade80',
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

export function EnhancedCosmeticsStats({ stats }: EnhancedCosmeticsStatsProps) {
  return (
    <>
      <GridWrapper preset="stats">
        <StatCard
          icon={Package}
          label="Total Cosmetics"
          value={stats.totalCosmetics.toLocaleString()}
          trend={stats.totalTrend}
          sparkline={stats.totalSparkline}
          iconColor="text-brand-600 dark:text-brand-400"
          iconBg="bg-brand-100 dark:bg-brand-500/20"
        />
        
        <StatCard
          icon={Palette}
          label="Name Colors"
          value={stats.nameColors.toLocaleString()}
          trend={stats.colorsTrend}
          sparkline={stats.colorsSparkline}
          iconColor="text-purple-600 dark:text-purple-400"
          iconBg="bg-purple-100 dark:bg-purple-500/20"
        />
        
        <StatCard
          icon={Sparkles}
          label="Name Effects"
          value={stats.nameEffects.toLocaleString()}
          trend={stats.effectsTrend}
          sparkline={stats.effectsSparkline}
          iconColor="text-blue-600 dark:text-blue-400"
          iconBg="bg-blue-100 dark:bg-blue-500/20"
        />
        
        <StatCard
          icon={Award}
          label="Decorations"
          value={stats.decorations.toLocaleString()}
          trend={stats.decorationsTrend}
          sparkline={stats.decorationsSparkline}
          iconColor="text-green-600 dark:text-green-400"
          iconBg="bg-green-100 dark:bg-green-500/20"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          icon={TrendingUp}
          label="Total Sales"
          value={stats.totalSales.toLocaleString()}
          trend={stats.salesTotalTrend}
          sparkline={stats.salesTotalSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
        
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={`${stats.totalRevenue.toLocaleString()} W-C`}
          trend={stats.revenueTrend}
          sparkline={stats.revenueSparkline}
          iconColor="text-success-600 dark:text-success-400"
          iconBg="bg-success-100 dark:bg-success-500/20"
        />
      </GridWrapper>
    </>
  );
}
