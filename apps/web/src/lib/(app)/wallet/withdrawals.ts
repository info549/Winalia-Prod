/**
 * Manual Withdrawal System for Winalia
 * Admin approval required for all withdrawals
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export interface WithdrawalRequest {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  paymentMethodId?: string;
  adminNotes?: string;
  processedBy?: string;
  processedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWithdrawalRequest {
  amount: number;
  currency?: string;
  paymentMethodId?: string;
  notes?: string;
}

export interface WithdrawalLimits {
  dailyLimit: number;
  weeklyLimit: number;
  monthlyLimit: number;
  dailyWithdrawn: number;
  weeklyWithdrawn: number;
  monthlyWithdrawn: number;
}

/**
 * Create a withdrawal request
 */
export async function createWithdrawalRequest(
  userId: string,
  request: CreateWithdrawalRequest
): Promise<{ success: boolean; error?: string; requestId?: string }> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    // Check withdrawal limits
    const limitCheck = await checkWithdrawalLimits(userId, request.amount);
    if (!limitCheck.success) {
      return { success: false, error: limitCheck.error };
    }
    
    // Check user balance
    const { data: wallet } = await supabase
      .from('wallets')
      .select('usd_balance')
      .eq('user_id', userId)
      .single();
    
    if (!wallet || wallet.usd_balance < request.amount) {
      return { success: false, error: 'Insufficient balance' };
    }
    
    // Create withdrawal request
    const { data: withdrawal, error } = await supabase
      .from('withdrawal_requests')
      .insert({
        user_id: userId,
        amount: request.amount,
        currency: request.currency || 'USD',
        payment_method_id: request.paymentMethodId,
        status: 'pending',
        admin_notes: request.notes,
      })
      .select()
      .single();
    
    if (error) {
      console.error('[WithdrawalService] Error creating request:', error);
      return { success: false, error: error.message };
    }
    
    // Log transaction
    await supabase.from('transactions').insert({
      user_id: userId,
      type: 'withdrawal',
      amount: -request.amount,
      currency: request.currency || 'USD',
      status: 'pending',
      description: `Withdrawal request #${withdrawal.id}`,
      method: 'Manual Approval',
      provider_tx_id: withdrawal.id,
    });
    
    // Update withdrawal limits
    await updateWithdrawalLimits(userId, request.amount);
    
    return { 
      success: true, 
      requestId: withdrawal.id 
    };
  } catch (error) {
    console.error('[WithdrawalService] Unexpected error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Check if user can withdraw amount based on limits
 */
async function checkWithdrawalLimits(
  userId: string, 
  amount: number
): Promise<{ success: boolean; error?: string }> {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  // Get or create withdrawal limits
  let { data: limits } = await supabase
    .from('withdrawal_limits')
    .select('*')
    .eq('user_id', userId)
    .single();
  
  if (!limits) {
    // Create default limits for user
    const { data: newLimits } = await supabase
      .from('withdrawal_limits')
      .insert({
        user_id: userId,
        daily_limit: 1000,
        weekly_limit: 5000,
        monthly_limit: 10000,
      })
      .select()
      .single();
    
    limits = newLimits;
  }
  
  // Reset counters if needed
  const today = new Date().toISOString().split('T')[0];
  if (limits.last_reset_date < today) {
    await supabase
      .from('withdrawal_limits')
      .update({
        daily_withdrawn: 0,
        last_reset_date: today,
      })
      .eq('user_id', userId);
    
    limits.daily_withdrawn = 0;
  }
  
  // Check limits
  if (amount > limits.daily_limit - limits.daily_withdrawn) {
    return { success: false, error: 'Daily withdrawal limit exceeded' };
  }
  
  if (amount > limits.weekly_limit - limits.weekly_withdrawn) {
    return { success: false, error: 'Weekly withdrawal limit exceeded' };
  }
  
  if (amount > limits.monthly_limit - limits.monthly_withdrawn) {
    return { success: false, error: 'Monthly withdrawal limit exceeded' };
  }
  
  return { success: true };
}

/**
 * Update withdrawal limits after request
 */
async function updateWithdrawalLimits(userId: string, amount: number): Promise<void> {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  await supabase.rpc('increment_withdrawal_limits', {
    p_user_id: userId,
    p_amount: amount,
  });
}

/**
 * Get user's withdrawal requests
 */
export async function getWithdrawalRequests(
  userId: string,
  status?: string
): Promise<WithdrawalRequest[]> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    let query = supabase
      .from('withdrawal_requests')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error('[WithdrawalService] Error fetching requests:', error);
      return [];
    }
    
    return data || [];
  } catch (error) {
    console.error('[WithdrawalService] Unexpected error:', error);
    return [];
  }
}

/**
 * Get all withdrawal requests (admin only)
 */
export async function getAdminWithdrawalRequests(
  status?: string
): Promise<WithdrawalRequest[]> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    let query = supabase
      .from('withdrawal_requests')
      .select(`
        *,
        profiles!withdrawal_requests_user_id_fkey (
          username,
          email
        ),
        payment_methods (
          type,
          last4,
          brand
        )
      `)
      .order('created_at', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error('[WithdrawalService] Error fetching all requests:', error);
      return [];
    }
    
    return data || [];
  } catch (error) {
    console.error('[WithdrawalService] Unexpected error:', error);
    return [];
  }
}

/**
 * Approve withdrawal request (admin only)
 * Note: Requires admin authentication check in the calling code
 */
export async function approveWithdrawalRequest(
  requestId: string,
  adminId: string,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    // Verify admin is authenticated (simple check for now)
    const { data: adminProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', adminId)
      .single();
    
    if (!adminProfile) {
      return { success: false, error: 'Admin not found' };
    }
    
    // Get withdrawal request
    const { data: withdrawal } = await supabase
      .from('withdrawal_requests')
      .select('*')
      .eq('id', requestId)
      .single();
    
    if (!withdrawal) {
      return { success: false, error: 'Withdrawal request not found' };
    }
    
    if (withdrawal.status !== 'pending') {
      return { success: false, error: 'Request already processed' };
    }
    
    // Process withdrawal from wallet
    const { debitWallet } = await import('./service');
    const result = await debitWallet(
      withdrawal.user_id,
      withdrawal.amount,
      withdrawal.currency.toLowerCase() as 'usd' | 'wcoins',
      'withdrawal',
      `Withdrawal approved - Request #${requestId}`
    );
    
    if (!result.success) {
      return { success: false, error: result.error };
    }
    
    // Update withdrawal request
    await supabase
      .from('withdrawal_requests')
      .update({
        status: 'approved',
        admin_notes: notes,
        processed_by: adminId,
        processed_at: new Date().toISOString(),
      })
      .eq('id', requestId);
    
    // Update transaction
    await supabase
      .from('transactions')
      .update({
        status: 'completed',
        processed_at: new Date().toISOString(),
      })
      .eq('provider_tx_id', requestId);
    
    return { success: true };
  } catch (error) {
    console.error('[WithdrawalService] Error approving request:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Reject withdrawal request (admin only)
 */
export async function rejectWithdrawalRequest(
  requestId: string,
  adminId: string,
  reason: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    // Update withdrawal request
    await supabase
      .from('withdrawal_requests')
      .update({
        status: 'rejected',
        admin_notes: reason,
        processed_by: adminId,
        processed_at: new Date().toISOString(),
      })
      .eq('id', requestId);
    
    // Update transaction
    await supabase
      .from('transactions')
      .update({
        status: 'cancelled',
      })
      .eq('provider_tx_id', requestId);
    
    return { success: true };
  } catch (error) {
    console.error('[WithdrawalService] Error rejecting request:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Mark withdrawal as processed (admin only - after manual payment)
 */
export async function markWithdrawalProcessed(
  requestId: string,
  adminId: string,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    await supabase
      .from('withdrawal_requests')
      .update({
        status: 'processed',
        admin_notes: notes,
        processed_by: adminId,
        processed_at: new Date().toISOString(),
      })
      .eq('id', requestId);
    
    return { success: true };
  } catch (error) {
    console.error('[WithdrawalService] Error marking processed:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Get user's withdrawal limits
 */
export async function getUserWithdrawalLimits(userId: string): Promise<WithdrawalLimits | null> {
  try {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    const { data, error } = await supabase
      .from('withdrawal_limits')
      .select('*')
      .eq('user_id', userId)
      .single();
    
    if (error || !data) {
      return null;
    }
    
    return {
      dailyLimit: data.daily_limit,
      weeklyLimit: data.weekly_limit,
      monthlyLimit: data.monthly_limit,
      dailyWithdrawn: data.daily_withdrawn,
      weeklyWithdrawn: data.weekly_withdrawn,
      monthlyWithdrawn: data.monthly_withdrawn,
    };
  } catch (error) {
    console.error('[WithdrawalService] Error getting limits:', error);
    return null;
  }
}
