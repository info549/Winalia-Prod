/**
 * Referral Types
 * Shared types for user referral system
 */

export interface ReferralMilestone {
  step: number;
  label: string;
  completed: boolean;
}

export interface ReferralProgress {
  current: number;
  milestones: ReferralMilestone[];
}

export interface ReferralUser {
  id: string;
  name: string;
  status: 'Active' | 'Pending';
  joinedDate: string;
  earnings: number;
  progress: ReferralProgress;
}

export interface ReferralSummary {
  code: string;
  link: string;
  totalReferrals: number;
  activeReferrals: number;
  pendingRewards: number;
  totalEarned: number;
}

export interface ReferralResponse {
  summary: ReferralSummary;
  referrals: ReferralUser[];
}