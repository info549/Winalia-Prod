import React from 'react';
import { Users, MousePointerClick, UserPlus, DollarSign, TrendingUp, Wallet } from 'lucide-react';
import { StatCard } from '@/components/common/StatCard';
import { GridWrapper } from '@/components/common/GridWrapper';
import { formatCurrency } from '@/lib/utils';
import type { AffiliateStats } from '@/types';

interface AffiliateStatGridProps {
  stats: AffiliateStats;
}

export function AffiliateStatGrid({ stats }: AffiliateStatGridProps) {
  return (
    <>
      <GridWrapper preset="stats">
        <StatCard
          label="Total Affiliates"
          value={stats.totalAffiliates.toString()}
          description={`${stats.activeAffiliates} active`}
          icon={Users}
          variant="brand"
        />
        <StatCard
          label="Total Clicks"
          value={stats.totalClicks.toLocaleString()}
          description="All time"
          icon={MousePointerClick}
          variant="blue"
        />
        <StatCard
          label="Total Signups"
          value={stats.totalSignups.toLocaleString()}
          description="Referred users"
          icon={UserPlus}
          variant="success"
        />
        <StatCard
          label="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          description="Generated"
          icon={DollarSign}
          variant="warning"
        />
      </GridWrapper>
      
      <GridWrapper preset="stats">
        <StatCard
          label="Commission Paid"
          value={formatCurrency(stats.totalCommissionPaid)}
          description="To affiliates"
          icon={Wallet}
          variant="orange"
        />
        <StatCard
          label="Platform Revenue"
          value={formatCurrency(stats.totalRevenue - stats.totalCommissionPaid)}
          description="After commissions"
          icon={TrendingUp}
          variant="success"
        />
        <StatCard
          label="Avg. Commission Rate"
          value={`${((stats.totalCommissionPaid / stats.totalRevenue) * 100).toFixed(1)}%`}
          description="Overall"
          icon={TrendingUp}
          variant="brand"
        />
        <StatCard
          label="Conversion Rate"
          value={`${((stats.totalSignups / stats.totalClicks) * 100).toFixed(1)}%`}
          description="Clicks to signups"
          icon={TrendingUp}
          variant="blue"
        />
      </GridWrapper>
    </>
  );
}
