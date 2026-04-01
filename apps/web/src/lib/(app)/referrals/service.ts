/**
 * Referral Service
 * Backend logic for referral operations
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export interface CreateReferralOptions {
  referrerCode: string;
  referredId: string;
}

export interface ProcessMilestoneOptions {
  referralId: string;
  milestone: 'signup' | 'first_deposit' | 'account_validated';
}

/**
 * Create a referral when a user signs up with a referral code
 */
export async function createReferral(options: CreateReferralOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Referral Service] Creating referral:', options);
    
    const { data, error } = await supabase.rpc('create_referral', {
      p_referrer_code: options.referrerCode,
      p_referred_id: options.referredId,
    });
    
    if (error) {
      console.error('[Referral Service] Error creating referral:', error);
      throw new Error(`Failed to create referral: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Referral Service] Referral created successfully:', result);
    
    return {
      success: result.success,
      referralId: result.referral_id,
      error: result.error,
    };
  } catch (error) {
    console.error('[Referral Service] Unexpected error creating referral:', error);
    throw error;
  }
}

/**
 * Process a referral milestone and trigger rewards
 */
export async function processReferralMilestone(options: ProcessMilestoneOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Referral Service] Processing referral milestone:', options);
    
    const { data, error } = await supabase.rpc('process_referral_milestone', {
      p_referral_id: options.referralId,
      p_milestone: options.milestone,
    });
    
    if (error) {
      console.error('[Referral Service] Error processing milestone:', error);
      throw new Error(`Failed to process milestone: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Referral Service] Milestone processed successfully:', result);
    
    return {
      success: result.success,
      error: result.error,
    };
  } catch (error) {
    console.error('[Referral Service] Unexpected error processing milestone:', error);
    throw error;
  }
}

/**
 * Get user's referral link and code
 */
export async function getUserReferralLink(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Referral Service] Getting referral link for user:', userId);
    
    const { data, error } = await supabase.rpc('get_referral_link', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Referral Service] Error getting referral link:', error);
      throw new Error(`Failed to get referral link: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Referral Service] No referral link found for user:', userId);
      return {
        code: 'NONE',
        link: 'https://winalia.com/ref/NONE',
      };
    }
    
    const result = data[0];
    console.log('[Referral Service] Referral link retrieved:', result);
    
    return {
      code: result.code,
      link: result.link,
    };
  } catch (error) {
    console.error('[Referral Service] Unexpected error getting referral link:', error);
    throw error;
  }
}

/**
 * Get comprehensive referral data for a user
 */
export async function getUserReferralData(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Referral Service] Getting referral data for user:', userId);
    
    const { data, error } = await supabase.rpc('get_referrals', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Referral Service] Error getting referral data:', error);
      throw new Error(`Failed to get referral data: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Referral Service] No referral data found for user:', userId);
      return {
        summary: {
          code: 'NONE',
          link: 'https://winalia.com/ref/NONE',
          totalReferrals: 0,
          activeReferrals: 0,
          pendingRewards: 0,
          totalEarned: 0,
        },
        referrals: [],
      };
    }
    
    // Parse the results
    let summary = null;
    let referrals = [];
    
    for (const row of data) {
      if (row.summary) {
        summary = row.summary;
      }
      if (row.referrals) {
        referrals = row.referrals || [];
      }
    }
    
    console.log('[Referral Service] Referral data retrieved:', {
      totalReferrals: summary?.totalReferrals,
      referralsCount: referrals?.length,
    });
    
    return {
      summary: summary || {
        code: 'NONE',
        link: 'https://winalia.com/ref/NONE',
        totalReferrals: 0,
        activeReferrals: 0,
        pendingRewards: 0,
        totalEarned: 0,
      },
      referrals: referrals || [],
    };
  } catch (error) {
    console.error('[Referral Service] Unexpected error getting referral data:', error);
    throw error;
  }
}
