import type { AffiliateResponse } from '@/types/affiliates';

/**
 * Fetch affiliate data for a user
 * @param userId - User ID to fetch affiliate data for
 */
export async function fetchAffiliateData({
  userId,
}: {
  userId: string;
}): Promise<AffiliateResponse> {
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
    
    console.log('[Affiliates API] Fetching affiliate data for user:', userId);
    
    // Call the Supabase RPC function
    const { data, error } = await supabase.rpc('get_affiliates', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Affiliates API] Error fetching affiliate data:', error);
      throw new Error(`Failed to fetch affiliate data: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Affiliates API] No affiliate data found for user:', userId);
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
    console.log('[Affiliates API] Successfully fetched affiliate data:', {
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
    console.error('[Affiliates API] Unexpected error:', error);
    throw error;
  }
}

/**
 * Get affiliate link for sharing
 * @param userId - User ID to get affiliate link for
 */
export async function getAffiliateLink(userId: string): Promise<{ isAffiliate: boolean; code: string; link: string }> {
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
    
    console.log('[Affiliates API] Getting affiliate link for user:', userId);
    
    const { data, error } = await supabase.rpc('get_affiliate_link', {
      p_user_id: userId,
    });
    
    if (error) {
      console.error('[Affiliates API] Error getting affiliate link:', error);
      throw new Error(`Failed to get affiliate link: ${error.message}`);
    }
    
    if (!data || data.length === 0) {
      console.log('[Affiliates API] No affiliate link found for user:', userId);
      return {
        isAffiliate: false,
        code: '',
        link: '',
      };
    }
    
    const result = data[0];
    console.log('[Affiliates API] Successfully got affiliate link:', result);
    
    return {
      isAffiliate: result.is_affiliate,
      code: result.code || '',
      link: result.link || '',
    };
  } catch (error) {
    console.error('[Affiliates API] Unexpected error getting affiliate link:', error);
    throw error;
  }
}