/**
 * Wallet Types
 * Shared types for wallet/balance management
 */

export type TransactionType = 'earning' | 'deposit' | 'withdrawal' | 'purchase';
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled';
export type PaymentMethodType = 'card' | 'paypal' | 'bank';

export interface Transaction {
  id: number;  // Changed from string to number for component compatibility
  type: TransactionType;
  amount: number;
  method: string;
  date: string;
  status: TransactionStatus;
  description?: string;
  icon?: React.ComponentType; // For the icon component
}

export interface PaymentMethod {
  id: number;  // Changed from string to number for component compatibility
  type: PaymentMethodType;
  name: string;
  isDefault: boolean;
  brand?: string;
  lastFour?: string;
  expiry?: string;
  email?: string;
}

export interface WalletBalance {
  available: number;
  pending: number;
  totalEarnings: number;
  snipes: number;
}

export interface WalletData {
  balance: WalletBalance;
  transactions: Transaction[];
  paymentMethods: PaymentMethod[];
}

export interface DepositRequest {
  amount: number;
  paymentMethodId: string;
}

export interface WithdrawRequest {
  amount: number;
  paymentMethodId: string;
}