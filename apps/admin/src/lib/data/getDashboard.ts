/**
 * Server helper — Dashboard
 * Single source of truth for dashboard data fetching.
 */
import {
  mockDashboardStats,
  mockManualDeposits,
  mockWithdrawals,
  mockDisputes,
  mockSupportTickets,
  revenueChartData,
} from '@/data/mockData';
import type { DashboardStats, ManualDeposit, Withdrawal, Dispute, SupportTicket } from '@/types';

export interface DashboardData {
  stats: DashboardStats;
  recentDeposits: ManualDeposit[];
  recentWithdrawals: Withdrawal[];
  recentDisputes: Dispute[];
  recentTickets: SupportTicket[];
  revenueChart: typeof revenueChartData;
}

export function getDashboard(): DashboardData {
  return {
    stats: mockDashboardStats,
    recentDeposits: mockManualDeposits.slice(0, 5),
    recentWithdrawals: mockWithdrawals.slice(0, 5),
    recentDisputes: mockDisputes.filter(d => d.status === 'open' || d.status === 'under_review'),
    recentTickets: mockSupportTickets.filter(t => t.status === 'open' || t.status === 'in_progress'),
    revenueChart: revenueChartData,
  };
}