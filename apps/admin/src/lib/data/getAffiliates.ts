/**
 * Server helper — Affiliates
 * Single source of truth for affiliate data fetching.
 */
import { mockAffiliateUsers, mockAffiliateAnalytics, mockAffiliateStats } from '@/data/mockAffiliateData';
import type { Affiliate, AffiliateAnalytics, AffiliateStats } from '@/types';

export function getAffiliates(): Affiliate[] {
  return mockAffiliateUsers;
}

export function getAffiliateById(id: string): Affiliate | undefined {
  return mockAffiliateUsers.find(a => a.id === id);
}

export function getAffiliateByUserId(userId: string): Affiliate | undefined {
  return mockAffiliateUsers.find(a => a.userId === userId);
}

export function getAffiliateByCode(code: string): Affiliate | undefined {
  return mockAffiliateUsers.find(a => a.affiliateCode === code);
}

export function getAffiliateAnalytics(affiliateId: string): AffiliateAnalytics | null {
  return mockAffiliateAnalytics[affiliateId] || null;
}

export function getAffiliateStats(): AffiliateStats {
  return mockAffiliateStats;
}

export function getActiveAffiliates(): Affiliate[] {
  return mockAffiliateUsers.filter(a => a.status === 'active');
}

export function getAffiliatesByTier(tier: string): Affiliate[] {
  return mockAffiliateUsers.filter(a => a.tier === tier);
}