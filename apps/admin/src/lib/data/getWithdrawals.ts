/**
 * Server helper — Withdrawals
 * Single source of truth for withdrawal data fetching.
 */
import { mockWithdrawals } from '@/data/mockData';
import type { Withdrawal } from '@/types';

export function getWithdrawals(): Withdrawal[] {
  return mockWithdrawals;
}

export function getWithdrawalById(id: string): Withdrawal | undefined {
  return mockWithdrawals.find(w => w.id === id);
}