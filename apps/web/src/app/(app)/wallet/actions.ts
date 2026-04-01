'use server';

import { redirect } from 'next/navigation';
import { processDeposit, processWithdraw } from '@/lib/(app)/wallet/service';
import { createClient } from '@/lib/supabase/server';

export async function depositAction(formData: FormData) {
  try {
    const amount = parseFloat(formData.get('amount') as string);
    const provider = formData.get('provider') as 'xsolla' | 'viva';
    const email = formData.get('email') as string;
    const fullName = formData.get('fullName') as string;

    if (!amount || amount <= 0) {
      return { error: 'Please enter a valid amount' };
    }

    if (!provider) {
      return { error: 'Please select a payment provider' };
    }

    const result = await processDeposit(
      { amount },
      provider,
      { email, fullName }
    );

    if (!result.success) {
      return { error: result.error };
    }

    // Redirect to payment URL
    if (result.paymentUrl) {
      redirect(result.paymentUrl);
    }

    return { success: true };
  } catch (error) {
    console.error('[Deposit Action] Error:', error);
    return { error: 'Failed to process deposit' };
  }
}

export async function withdrawAction(formData: FormData) {
  try {
    const amount = parseFloat(formData.get('amount') as string);
    const paymentMethodId = formData.get('paymentMethodId') as string;

    if (!amount || amount <= 0) {
      return { error: 'Please enter a valid amount' };
    }

    const result = await processWithdraw(
      { amount },
      paymentMethodId || undefined
    );

    if (!result.success) {
      return { error: result.error };
    }

    return { 
      success: true, 
      message: 'Withdrawal request submitted successfully. Awaiting admin approval.',
      requestId: result.requestId 
    };
  } catch (error) {
    console.error('[Withdraw Action] Error:', error);
    return { error: 'Failed to process withdrawal' };
  }
}
