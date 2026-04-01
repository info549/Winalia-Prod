"use client";

import React from "react";
import { Users, Wallet, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, Gamepad2, AlertTriangle, MessageSquare } from "lucide-react";
import { formatCurrency, formatDateTime, getStatusColor } from "@/lib/utils";
import { ErrorBanner, SkeletonStatGrid } from "@/components/common";
import { GridWrapper } from "@/components/common/GridWrapper";
import { useDashboardData } from "@/hooks/data";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import {
  EnhancedStatCard,
  QuickActionsBar,
  SystemHealthWidget,
  AdminActivityFeed,
  PerformanceMetrics,
  QuickInsightsPanel,
} from "@/components/dashboard";
import { ModeratorDashboard } from "@/components/dashboard/ModeratorDashboard";
import { JournalistDashboard } from "@/components/dashboard/JournalistDashboard";

export default function Dashboard() {
  const { user } = useAuth();
  const { stats, recentDeposits, recentWithdrawals, recentDisputes, recentTickets, loading, error, refetch } = useDashboardData();

  // Route to role-specific dashboard
  if (user?.role === 'moderator') {
    return <ModeratorDashboard />;
  }

  if (user?.role === 'journalist') {
    return <JournalistDashboard />;
  }

  // Management and Admin see the full dashboard

  // Generate realistic sparkline data with smooth trends
  const generateSparklineData = () => {
    const baseValue = 70;
    const trend = Math.random() > 0.5 ? 1 : -1; // Upward or downward trend
    const data: number[] = [];
    
    for (let i = 0; i < 7; i++) {
      const trendValue = baseValue + (trend * i * 3);
      const noise = (Math.random() - 0.5) * 8; // Small random variation
      const value = Math.max(30, Math.min(100, trendValue + noise));
      data.push(Math.round(value));
    }
    
    return data;
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Welcome Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Admin'}</span>!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Items needing attention</p>
          <p className="text-3xl font-bold text-brand-600 dark:text-brand-400 mt-1">
            {stats.pendingDeposits + stats.pendingWithdrawals + stats.pendingKYC}
          </p>
        </div>
      </div>

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}

      {/* Quick Actions Bar */}
      {!loading && <QuickActionsBar />}

      {/* Enhanced Stats Grid */}
      {loading ? (
        <>
          <SkeletonStatGrid count={4} preset="stats" />
          <SkeletonStatGrid count={4} preset="stats" />
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <EnhancedStatCard
              label="Total Users"
              value={stats.totalUsers.toLocaleString()}
              description={`${stats.activeUsers.toLocaleString()} active users`}
              icon={Users}
              variant="brand"
              trend={{ value: 12.5, isPositive: true }}
              sparklineData={generateSparklineData()}
            />
            <EnhancedStatCard
              label="Total Revenue"
              value={formatCurrency(stats.totalRevenue)}
              description="All time earnings"
              icon={Wallet}
              variant="success"
              trend={{ value: 8.3, isPositive: true }}
              sparklineData={generateSparklineData()}
            />
            <EnhancedStatCard
              label="Pending Deposits"
              value={stats.pendingDeposits.toString()}
              description="Awaiting review"
              icon={ArrowDownToLine}
              variant="warning"
              href="/deposits"
              sparklineData={generateSparklineData()}
            />
            <EnhancedStatCard
              label="Pending Withdrawals"
              value={stats.pendingWithdrawals.toString()}
              description="Awaiting processing"
              icon={ArrowUpFromLine}
              variant="warning"
              href="/withdrawals"
              sparklineData={generateSparklineData()}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <EnhancedStatCard
              label="Pending KYC"
              value={stats.pendingKYC.toString()}
              description="Awaiting verification"
              icon={ShieldCheck}
              variant="blue"
              href="/kyc"
              sparklineData={generateSparklineData()}
            />
            <EnhancedStatCard
              label="Active Matches"
              value={stats.activeMatches.toString()}
              description="In progress now"
              icon={Gamepad2}
              variant="brand"
              href="/matches"
              trend={{ value: 5.2, isPositive: true }}
              sparklineData={generateSparklineData()}
            />
            <EnhancedStatCard
              label="Open Disputes"
              value={stats.openDisputes.toString()}
              description="Needs attention"
              icon={AlertTriangle}
              variant="error"
              href="/disputes"
              trend={{ value: 3.1, isPositive: false }}
              sparklineData={generateSparklineData()}
            />
            <EnhancedStatCard
              label="Open Tickets"
              value={stats.openTickets.toString()}
              description="Support requests"
              icon={MessageSquare}
              variant="orange"
              href="/support"
              sparklineData={generateSparklineData()}
            />
          </div>
        </>
      )}


      {/* Recent Activity - 2 Column Layout */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border-color bg-surface p-6 animate-pulse">
              <div className="flex items-center justify-between mb-4">
                <div className="h-5 w-32 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="flex items-center justify-between p-3 rounded-lg bg-surface-hover">
                    <div className="space-y-2">
                      <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
                      <div className="h-3 w-16 rounded bg-gray-100 dark:bg-gray-800" />
                    </div>
                    <div className="space-y-2 text-right">
                      <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-700 ml-auto" />
                      <div className="h-4 w-14 rounded-full bg-gray-100 dark:bg-gray-800 ml-auto" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
      <>
      {/* Row 1: Recent Deposits & Recent Withdrawals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Deposits */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Deposits</h3>
            <Link href="/deposits" className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            {recentDeposits.slice(0, 5).map((deposit) => (
              <div key={deposit.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{deposit.username}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{deposit.paymentMethod}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(deposit.amount)}</p>
                  <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(deposit.status)}`}>
                    {deposit.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Withdrawals */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Withdrawals</h3>
            <Link href="/withdrawals" className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            {recentWithdrawals.slice(0, 5).map((withdrawal) => (
              <div key={withdrawal.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{withdrawal.username}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{withdrawal.paymentMethod}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(withdrawal.amount)}</p>
                  <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(withdrawal.status)}`}>
                    {withdrawal.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 2: Active Disputes & Recent Support Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Disputes */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Active Disputes</h3>
            <Link href="/disputes" className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            {recentDisputes.slice(0, 5).map((dispute) => (
              <div key={dispute.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{dispute.reporterUsername} vs {dispute.reportedUsername}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-[200px]">{dispute.reason}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(dispute.status)}`}>
                    {dispute.status.replace('_', ' ')}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{formatDateTime(dispute.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Support Tickets */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Support Tickets</h3>
            <Link href="/support" className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            {recentTickets.slice(0, 5).map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{ticket.subject}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{ticket.username}</p>
                </div>
                <div className="text-right ml-3">
                  <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{formatDateTime(ticket.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Admin Activity & Quick Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <AdminActivityFeed />
        <QuickInsightsPanel />
      </div>
      </>
      )}
    </div>
  );
}