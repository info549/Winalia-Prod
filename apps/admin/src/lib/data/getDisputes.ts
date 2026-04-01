/**
 * Server helper — Disputes
 * Single source of truth for dispute data fetching.
 */
import { mockDisputes } from '@/data/mockData';
import type { Dispute } from '@/types';

export function getDisputes(): Dispute[] {
  return mockDisputes;
}

export function getDisputeById(id: string): Dispute | undefined {
  return mockDisputes.find(d => d.id === id);
}