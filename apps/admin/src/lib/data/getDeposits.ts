/**
 * Server helper — Deposits
 * Single source of truth for deposit data fetching.
 */
import { mockManualDeposits } from '@/data/mockData';
import type { ManualDeposit } from '@/types';

export function getDeposits(): ManualDeposit[] {
  return mockManualDeposits;
}

export function getDepositById(id: string): ManualDeposit | undefined {
  return mockManualDeposits.find(d => d.id === id);
}