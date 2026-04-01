/**
 * Wallet Service - Real Implementation with PSP Integrations
 * Integrates with Xsolla and Viva Wallet for deposits
 * Manual approval system for withdrawals
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';
import { createXsollaDeposit } from './xsolla';
import { createVivaDeposit } from './viva';
import { createWithdrawalRequest } from './withdrawals';
import { getSnipeTokenBalance } from './snipes';

export type WalletBalance = {
  available: number;  // W-Coins available
  pending: number;  // Pending withdrawals
  totalEarnings: number;
  snipeTokens: number;   // Available snipe tokens
};

export type PaymentMethodType = 'card' | 'paypal';

export type PaymentMethod = {
  id: number;
  type: PaymentMethodType;
  name: string;
  isDefault: boolean;
  brand: string;
  lastFour?: string;
  expiry?: string;
  email?: string;
};

export type TransactionType = 'earning' | 'deposit' | 'withdrawal';

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled';

export type Transaction = {
  id: number;
  type: TransactionType;
  amount: number;
  method: string;  // 'W-Coins', 'Credit Card', etc.
  date: string;
  status: TransactionStatus;
  description?: string;
};

export type WalletData = {
  balance: WalletBalance;
  transactions: Transaction[];
  paymentMethods: PaymentMethod[];
};

export type DepositRequest = {
  amount: number;
};

export type WithdrawRequest = {
  amount: number;
};

// Real implementation with fallback to zeros if tables missing
export const getWalletData = cache(async (userId: string, cookieStore?: any): Promise<WalletData> => {
  const supabase = await createClient(cookieStore);
  
  // Try to fetch wallet - returns zeros if table doesn't exist or no row
  const { data: wallet, error } = await supabase
    .from('wallets')
    .select('wcoins_balance, usd_balance, pending_balance, total_earned, total_withdrawn')
    .eq('user_id', userId)
    .single();
  
  if (error) {
    console.log('[WalletService] Wallet fetch failed (table may not exist):', error.message);
    return getDefaultWalletData();
  }
  
  // Fetch transactions separately
  const { data: transactions } = await supabase
    .from('transactions')
    .select('id, type, amount, currency, status, description, created_at, match_id, method')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);
  
  const { data: paymentMethods } = await supabase
    .from('payment_methods')
    .select('id, type, last4, brand, expiry_month, expiry_year, is_default, provider')
    .eq('user_id', userId)
    .eq('is_active', true);
  
  // Fetch pending withdrawal amount
  const { data: pendingWithdrawals } = await supabase
    .from('withdrawal_requests')
    .select('amount')
    .eq('user_id', userId)
    .eq('status', 'pending');
  
  const pendingAmount = pendingWithdrawals?.reduce((sum, w) => sum + w.amount, 0) || 0;
  
  // Get snipe token balance
  const snipeBalance = await getSnipeTokenBalance(userId, cookieStore);
  
  return {
    balance: {
      available: wallet?.wcoins_balance || 0,
      pending: pendingAmount,
      totalEarnings: wallet?.total_earned || wallet?.usd_balance || 0,
      snipeTokens: snipeBalance.tokens,
    },
    transactions: transactions?.map(tx => ({
      id: tx.id,
      type: tx.type,
      amount: tx.amount,
      method: tx.method || tx.currency === 'wcoins' ? 'W-Coins' : 'USD',
      date: new Date(tx.created_at).toLocaleDateString(),
      status: tx.status,
      description: tx.description,
    })) || [],
    paymentMethods: paymentMethods?.map(pm => ({
      id: pm.id,
      type: pm.type,
      name: `${pm.brand} ending in ${pm.last4}`,
      isDefault: pm.is_default,
      brand: pm.brand || 'Unknown',
      lastFour: pm.last4,
      expiry: pm.expiry_month && pm.expiry_year ? `${pm.expiry_month}/${pm.expiry_year}` : undefined,
    })) || [],
  };
});

function getDefaultWalletData(): WalletData {
  return {
    balance: {
      available: 0,
      pending: 0,
      totalEarnings: 0,
      snipeTokens: 0,
    },
    transactions: [],
    paymentMethods: [],
  };
}

// Credit wallet - requires wallets table
export async function creditWallet(
  userId: string, 
  amount: number, 
  currency: 'wcoins' | 'usd',
  type: string,
  description: string,
  matchId?: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient(undefined);
  
  const { data: wallet, error: fetchError } = await supabase
    .from('wallets')
    .select('wcoins_balance, usd_balance')
    .eq('user_id', userId)
    .single();
  
  if (fetchError || !wallet) {
    return { success: false, error: 'Wallet not found - table may not exist' };
  }
  
  const field = currency === 'wcoins' ? 'wcoins_balance' : 'usd_balance';
  const current = currency === 'wcoins' ? wallet.wcoins_balance : wallet.usd_balance;
  
  const { error: updateError } = await supabase
    .from('wallets')
    .update({ 
      [field]: current + amount,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);
  
  if (updateError) {
    return { success: false, error: updateError.message };
  }
  
  // Log transaction
  await supabase.from('transactions').insert({
    user_id: userId,
    type,
    amount,
    currency,
    status: 'completed',
    description,
    match_id: matchId,
  });
  
  return { success: true };
}

// Debit wallet - requires wallets table  
export async function debitWallet(
  userId: string, 
  amount: number, 
  currency: 'wcoins' | 'usd',
  type: string,
  description: string,
  matchId?: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient(undefined);
  
  const { data: wallet, error: fetchError } = await supabase
    .from('wallets')
    .select('wcoins_balance, usd_balance')
    .eq('user_id', userId)
    .single();
  
  if (fetchError || !wallet) {
    return { success: false, error: 'Wallet not found' };
  }
  
  const field = currency === 'wcoins' ? 'wcoins_balance' : 'usd_balance';
  const current = currency === 'wcoins' ? wallet.wcoins_balance : wallet.usd_balance;
  
  if (current < amount) {
    return { success: false, error: 'Insufficient balance' };
  }
  
  const { error: updateError } = await supabase
    .from('wallets')
    .update({ 
      [field]: current - amount,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);
  
  if (updateError) {
    return { success: false, error: updateError.message };
  }
  
  await supabase.from('transactions').insert({
    user_id: userId,
    type,
    amount: -amount,
    currency,
    status: 'completed',
    description,
    match_id: matchId,
  });
  
  return { success: true };
}

// Real deposit processing with PSP integration
export async function processDeposit(
  request: DepositRequest,
  provider: 'xsolla' | 'viva',
  userDetails: {
    email: string;
    fullName: string;
  }
): Promise<{ success: boolean; paymentUrl?: string; error?: string }> {
  try {
    const supabase = await createClient(undefined);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }

    let paymentResponse;
    
    if (provider === 'xsolla') {
      paymentResponse = await createXsollaDeposit(
        user.id,
        request.amount,
        `Deposit of $${request.amount} to Winalia wallet`
      );
    } else if (provider === 'viva') {
      paymentResponse = await createVivaDeposit(
        user.id,
        request.amount,
        userDetails.email,
        userDetails.fullName,
        `Deposit of $${request.amount} to Winalia wallet`
      );
    } else {
      return { success: false, error: 'Invalid payment provider' };
    }
    
    // Create pending transaction
    const transactionId = 'transactionId' in paymentResponse ? paymentResponse.transactionId : paymentResponse.orderCode.toString();
    const paymentUrl = 'paymentUrl' in paymentResponse ? paymentResponse.paymentUrl : paymentResponse.checkoutUrl;
    
    await supabase.from('transactions').insert({
      user_id: user.id,
      type: 'deposit',
      amount: request.amount,
      currency: 'USD',
      status: 'pending',
      description: `${provider} deposit - ${transactionId}`,
      method: provider,
      provider_tx_id: transactionId,
    });
    
    return {
      success: true,
      paymentUrl,
    };
  } catch (error) {
    console.error('[WalletService] Error processing deposit:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Deposit processing failed' 
    };
  }
}

// Manual withdrawal processing
export async function processWithdraw(
  request: WithdrawRequest,
  paymentMethodId?: string
): Promise<{ success: boolean; error?: string; requestId?: string }> {
  try {
    const supabase = await createClient(undefined);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }

    const result = await createWithdrawalRequest(user.id, {
      amount: request.amount,
      paymentMethodId,
    });
    
    if (!result.success) {
      return { success: false, error: result.error };
    }
    
    return { 
      success: true, 
      requestId: result.requestId 
    };
  } catch (error) {
    console.error('[WalletService] Error processing withdrawal:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Withdrawal processing failed' 
    };
  }
}

export async function addPaymentMethod(method: Omit<PaymentMethod, 'id'>): Promise<PaymentMethod> {
  console.warn('[WalletService] addPaymentMethod requires Stripe.js for tokenization');
  
  return {
    ...method,
    id: Date.now(),
  };
}

export async function removePaymentMethod(methodId: string): Promise<void> {
  const supabase = await createClient(undefined);
  await supabase
    .from('payment_methods')
    .update({ is_active: false })
    .eq('id', methodId);
}

export async function setDefaultPaymentMethod(methodId: string): Promise<void> {
  const supabase = await createClient(undefined);
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');
  
  await supabase
    .from('payment_methods')
    .update({ is_default: false })
    .eq('user_id', user.id);
    
  await supabase
    .from('payment_methods')
    .update({ is_default: true })
    .eq('id', methodId);
}