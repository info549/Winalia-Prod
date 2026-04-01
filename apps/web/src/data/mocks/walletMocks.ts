/**
 * Wallet Mock Data
 * Mock data for wallet/transactions - will be replaced with Supabase queries
 */

import type { Transaction, PaymentMethod, WalletBalance } from '@/lib/(app)/wallet/types';

export const MOCK_BALANCE: WalletBalance = {
  available: 245,
  pending: 50,
  totalEarnings: 502,
  snipes: 1250,
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'earning', amount: 25, method: 'Ranked Reward #1', date: 'Today, 14:32', status: 'completed' },
  { id: '2', type: 'earning', amount: 15, method: 'WinaMatch Win', date: 'Today, 12:15', status: 'completed' },
  { id: '3', type: 'deposit', amount: 50, method: 'Credit Card', date: 'Yesterday, 18:45', status: 'completed' },
  { id: '4', type: 'withdrawal', amount: 100, method: 'Bank Transfer', date: 'Yesterday, 16:20', status: 'pending' },
  { id: '5', type: 'earning', amount: 10, method: 'Referral Bonus', date: '2 days ago', status: 'completed' },
  { id: '6', type: 'earning', amount: 5, method: 'WinaMatch Win', date: '3 days ago', status: 'completed' },
  { id: '7', type: 'deposit', amount: 100, method: 'PayPal', date: '5 days ago', status: 'completed' },
  { id: '8', type: 'withdrawal', amount: 50, method: 'PayPal', date: '1 week ago', status: 'completed' },
];

export const MOCK_PAYMENT_METHODS: PaymentMethod[] = [
  { id: '1', type: 'card', name: 'Visa ending in 4242', expiry: '04/25', isDefault: true, brand: 'VISA', lastFour: '4242' },
  { id: '2', type: 'paypal', name: 'PayPal', email: 'alex@example.com', isDefault: false, brand: 'PayPal' },
];