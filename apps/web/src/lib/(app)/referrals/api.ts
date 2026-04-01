import type { ReferralResponse } from '@/types/referrals';

/**
 * Fetch referral data for a user
 * @param userId - User ID to fetch referrals for
 */
export async function fetchReferralData({
  userId,
}: {
  userId: string;
}): Promise<ReferralResponse> {
  try {
    // Handle client-side vs server-side
    let supabase;
    
    if (typeof window === 'undefined') {
      // Server-side
      const { createClient } = await import('@/lib/supabase/server');
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      supabase = createClient(cookieStore);
    } else {
      // Client-side
      const { createClient } = await import('@/lib/supabase/client');
      supabase = createClient();
    }
    
    console.log('[Referrals API] Fetching referral data for user:', userId);
    
    // Call the Supabase RPC function
    const { data, error } = await supabase.rpc('get_referrals', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Referrals API] Error fetching referral data:', error);
      throw new Error(`Failed to fetch referral data: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Referrals API] No referral data found for user:', userId);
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
    
    // Parse the results - the RPC returns multiple rows with summary and referrals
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
    
    console.log('[Referrals API] Successfully fetched referral data:', {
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
    console.error('[Referrals API] Unexpected error:', error);
    throw error;
  }
}

/**
 * Get referral link for sharing
 * @param userId - User ID to get referral link for
 */
export async function getReferralLink(userId: string): Promise<{ code: string; link: string }> {
  try {
    // Handle client-side vs server-side
    let supabase;
    
    if (typeof window === 'undefined') {
      // Server-side
      const { createClient } = await import('@/lib/supabase/server');
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      supabase = createClient(cookieStore);
    } else {
      // Client-side
      const { createClient } = await import('@/lib/supabase/client');
      supabase = createClient();
    }
    
    console.log('[Referrals API] Getting referral link for user:', userId);
    
    const { data, error } = await supabase.rpc('get_referral_link', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Referrals API] Error getting referral link:', error);
      throw new Error(`Failed to get referral link: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Referrals API] No referral link found for user:', userId);
      return {
        code: 'NONE',
        link: 'https://winalia.com/ref/NONE',
      };
    }
    
    const result = data[0];
    console.log('[Referrals API] Successfully got referral link:', result);
    
    return {
      code: result.code || 'NONE',
      link: result.link || 'https://winalia.com/ref/NONE',
    };
  } catch (error) {
    console.error('[Referrals API] Unexpected error getting referral link:', error);
    throw error;
  }
}