export type AffiliateStatus = 'Active' | 'Pending';

export interface AffiliateMilestone {
  step: number;
  label: string;
  completed: boolean;
}

export interface AffiliateProgress {
  current: number;
  milestones: AffiliateMilestone[];
}

export interface AffiliateUser {
  id: string;
  name: string;
  status: AffiliateStatus;
  joinedDate: string;
  earnings: number;
  progress: AffiliateProgress;
}

export interface AffiliateStats {
  totalClicks: number;
  signups: number;
  conversions: number;
  pendingPayout: number;
  totalEarned: number;
}

export interface AffiliateResponse {
  isAffiliate: boolean;
  code: string;
  link: string;
  tier: string;
  commissionRate: number;
  stats: AffiliateStats;
  referrals: AffiliateUser[];
}