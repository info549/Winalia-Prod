/**
 * Server helper — Wallets
 * Single source of truth for wallet data fetching.
 */
import { mockWallets } from '@/data/mockData';
import type { UserWallet } from '@/types';

export function getWallets(): UserWallet[] {
  return mockWallets;
}

export function getWalletByUserId(userId: string): UserWallet | undefined {
  return mockWallets.find(w => w.userId === userId);
}