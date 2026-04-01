import type { StaffMember } from '@/types';

export interface EnhancedStaffStats {
  total: number;
  management: number;
  admin: number;
  moderator: number;
  journalist: number;
  active: number;
  pendingInvites: number;
  avgLoginFrequency: number;
}

export interface StaffTrends {
  total?: number;
  management?: number;
  admin?: number;
  moderator?: number;
  journalist?: number;
  active?: number;
}

export interface StaffSparklines {
  total?: number[];
  management?: number[];
  admin?: number[];
  moderator?: number[];
  journalist?: number[];
}

export function calculateEnhancedStaffStats(
  staff: StaffMember[],
  previousStats?: EnhancedStaffStats
): {
  stats: EnhancedStaffStats;
  trends: StaffTrends;
  sparklines: StaffSparklines;
} {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  // Calculate current stats
  const stats: EnhancedStaffStats = {
    total: staff.length,
    management: staff.filter(s => s.role === 'management').length,
    admin: staff.filter(s => s.role === 'admin').length,
    moderator: staff.filter(s => s.role === 'moderator').length,
    journalist: staff.filter(s => s.role === 'journalist').length,
    active: staff.filter(s => {
      if (!s.lastLoginAt) return false;
      const lastLogin = new Date(s.lastLoginAt);
      return lastLogin >= sevenDaysAgo;
    }).length,
    pendingInvites: 0, // Would come from invitations data
    avgLoginFrequency: 0, // Would be calculated from login history
  };

  // Calculate trends (comparison with previous period)
  const trends: StaffTrends = {};
  if (previousStats) {
    const calculateTrend = (current: number, previous: number): number => {
      if (previous === 0) return 0;
      const change = ((current - previous) / previous) * 100;
      return Math.round(change * 10) / 10;
    };

    trends.total = calculateTrend(stats.total, previousStats.total);
    trends.management = calculateTrend(stats.management, previousStats.management);
    trends.admin = calculateTrend(stats.admin, previousStats.admin);
    trends.moderator = calculateTrend(stats.moderator, previousStats.moderator);
    trends.journalist = calculateTrend(stats.journalist, previousStats.journalist);
    trends.active = calculateTrend(stats.active, previousStats.active);
  }

  // Generate sparklines (last 7 days)
  const sparklines: StaffSparklines = {
    total: generateSparklineData(stats.total, 7),
    management: generateSparklineData(stats.management, 7),
    admin: generateSparklineData(stats.admin, 7),
    moderator: generateSparklineData(stats.moderator, 7),
    journalist: generateSparklineData(stats.journalist, 7),
  };

  return { stats, trends, sparklines };
}

function generateSparklineData(currentValue: number, days: number): number[] {
  // Generate realistic-looking sparkline data
  // In production, this would come from historical data
  const data: number[] = [];
  const variance = Math.max(1, Math.floor(currentValue * 0.15));
  
  for (let i = 0; i < days; i++) {
    const randomChange = Math.floor(Math.random() * variance * 2) - variance;
    const value = Math.max(0, currentValue + randomChange);
    data.push(value);
  }
  
  // Ensure last value matches current
  data[data.length - 1] = currentValue;
  
  return data;
}

export function calculateActivityMetrics(staff: StaffMember[]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  return {
    activeToday: staff.filter(s => {
      if (!s.lastLoginAt) return false;
      const lastLogin = new Date(s.lastLoginAt);
      return lastLogin >= today;
    }).length,
    activeThisWeek: staff.filter(s => {
      if (!s.lastLoginAt) return false;
      const lastLogin = new Date(s.lastLoginAt);
      return lastLogin >= weekAgo;
    }).length,
    avgSessionDuration: 45, // Would come from session tracking
    totalLogins: staff.filter(s => s.lastLoginAt).length * 3, // Mock calculation
    peakActivityHour: '2:00 PM', // Would come from analytics
  };
}