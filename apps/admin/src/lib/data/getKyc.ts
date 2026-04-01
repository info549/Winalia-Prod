/**
 * Server helper — KYC
 * Single source of truth for KYC submission data fetching.
 */
import { mockKYCSubmissions } from '@/data/mockData';
import type { KYCSubmission } from '@/types';

export function getKycSubmissions(): KYCSubmission[] {
  return mockKYCSubmissions;
}

export function getKycById(id: string): KYCSubmission | undefined {
  return mockKYCSubmissions.find(k => k.id === id);
}