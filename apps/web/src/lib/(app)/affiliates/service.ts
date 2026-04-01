/**
 * Affiliate Service
 * Backend logic for affiliate operations
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export interface CreateAffiliateOptions {
  userId: string;
}

export interface TrackClickOptions {
  affiliateCode: string;
  ipAddress?: string;
  userAgent?: string;
  referrerUrl?: string;
  landingPage?: string;
}

export interface CreateReferralOptions {
  affiliateCode: string;
  referredUserId: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface UpdateMilestoneOptions {
  referralId: string;
  milestone: 'first_deposit' | 'first_bet';
}

/**
 * Create a new affiliate for a user
 */
export async function createAffiliate(options: CreateAffiliateOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Affiliate Service] Creating affiliate:', options);
    
    const { data, error } = await supabase.rpc('create_affiliate', {
      p_user_id: options.userId,
    });
    
    if (error) {
      console.error('[Affiliate Service] Error creating affiliate:', error);
      throw new Error(`Failed to create affiliate: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Affiliate Service] Affiliate created successfully:', result);
    
    return {
      success: result.success,
      affiliateId: result.affiliate_id,
      affiliateCode: result.affiliate_code,
      error: result.error,
    };
  } catch (error) {
    console.error('[Affiliate Service] Unexpected error creating affiliate:', error);
    throw error;
  }
}

/**
 * Track an affiliate click
 */
export async function trackAffiliateClick(options: TrackClickOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Affiliate Service] Tracking affiliate click:', options);
    
    const { data, error } = await supabase.rpc('track_affiliate_click', {
      p_affiliate_code: options.affiliateCode,
      p_ip_address: options.ipAddress,
      p_user_agent: options.userAgent,
      p_referrer_url: options.referrerUrl,
      p_landing_page: options.landingPage,
    });
    
    if (error) {
      console.error('[Affiliate Service] Error tracking click:', error);
      throw new Error(`Failed to track click: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Affiliate Service] Click tracked successfully:', result);
    
    return {
      success: result.success,
      clickId: result.click_id,
      error: result.error,
    };
  } catch (error) {
    console.error('[Affiliate Service] Unexpected error tracking click:', error);
    throw error;
  }
}

/**
 * Create an affiliate referral when a user signs up
 */
export async function createAffiliateReferral(options: CreateReferralOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Affiliate Service] Creating affiliate referral:', options);
    
    const { data, error } = await supabase.rpc('create_affiliate_referral', {
      p_affiliate_code: options.affiliateCode,
      p_referred_user_id: options.referredUserId,
      p_ip_address: options.ipAddress,
      p_user_agent: options.userAgent,
    });
    
    if (error) {
      console.error('[Affiliate Service] Error creating referral:', error);
      throw new Error(`Failed to create referral: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Affiliate Service] Referral created successfully:', result);
    
    return {
      success: result.success,
      referralId: result.referral_id,
      error: result.error,
    };
  } catch (error) {
    console.error('[Affiliate Service] Unexpected error creating referral:', error);
    throw error;
  }
}

/**
 * Update affiliate referral milestone
 */
export async function updateAffiliateReferralMilestone(options: UpdateMilestoneOptions) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Affiliate Service] Updating referral milestone:', options);
    
    const { data, error } = await supabase.rpc('update_affiliate_referral_milestone', {
      p_referral_id: options.referralId,
      p_milestone: options.milestone,
    });
    
    if (error) {
      console.error('[Affiliate Service] Error updating milestone:', error);
      throw new Error(`Failed to update milestone: ${error.message}`);
    }
    
    const result = data[0];
    console.log('[Affiliate Service] Milestone updated successfully:', result);
    
    return {
      success: result.success,
      error: result.error,
    };
  } catch (error) {
    console.error('[Affiliate Service] Unexpected error updating milestone:', error);
    throw error;
  }
}

/**
 * Get user's affiliate link and code
 */
export async function getUserAffiliateLink(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Affiliate Service] Getting affiliate link for user:', userId);
    
    const { data, error } = await supabase.rpc('get_affiliate_link', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Affiliate Service] Error getting affiliate link:', error);
      throw new Error(`Failed to get affiliate link: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Affiliate Service] No affiliate link found for user:', userId);
      return {
        isAffiliate: false,
        code: '',
        link: '',
      };
    }
    
    const result = data[0];
    console.log('[Affiliate Service] Affiliate link retrieved:', result);
    
    return {
      isAffiliate: result.is_affiliate,
      code: result.code,
      link: result.link,
    };
  } catch (error) {
    console.error('[Affiliate Service] Unexpected error getting affiliate link:', error);
    throw error;
  }
}

/**
 * Get comprehensive affiliate data for a user
 */
export async function getUserAffiliateData(userId: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Affiliate Service] Getting affiliate data for user:', userId);
    
    const { data, error } = await supabase.rpc('get_affiliates', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Affiliate Service] Error getting affiliate data:', error);
      throw new Error(`Failed to get affiliate data: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Affiliate Service] No affiliate data found for user:', userId);
      return {
        isAffiliate: false,
        code: '',
        link: '',
        tier: 'Standard',
        commissionRate: 0,
        stats: {
          totalClicks: 0,
          signups: 0,
          conversions: 0,
          pendingPayout: 0,
          totalEarned: 0,
        },
        referrals: [],
      };
    }
    
    const result = data[0];
    console.log('[Affiliate Service] Affiliate data retrieved:', {
      isAffiliate: result.is_affiliate,
      tier: result.tier,
      referralsCount: result.referrals?.length || 0,
    });
    
    return {
      isAffiliate: result.is_affiliate,
      code: result.code || '',
      link: result.link || '',
      tier: result.tier || 'Standard',
      commissionRate: Number(result.commission_rate) || 0,
      stats: result.stats || {
        totalClicks: 0,
        signups: 0,
        conversions: 0,
        pendingPayout: 0,
        totalEarned: 0,
      },
      referrals: result.referrals || [],
    };
  } catch (error) {
    console.error('[Affiliate Service] Unexpected error getting affiliate data:', error);
    throw error;
  }
}
