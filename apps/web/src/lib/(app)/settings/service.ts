/**
 * Settings Service Layer - Server-Side Data Access
 * Direct Supabase access for server components, API routes for mutations
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export type AccountSettings = {
  username: string;
  email: string;
  legalName: string;
  country: string;
  memberSince: string;
  matchesPlayed: number;
  winRate: number;
  referralCode: string;
  emailVerified: boolean;
  currentPlan: string;
  planName: string;
};

export type PremiumSettings = {
  currentPlan: 'free' | 'plus' | 'premium';
  nextBillingDate: string | null;
  autoRenew: boolean;
};

export type SecuritySettings = {
  passwordLastChangedDays: number;
  twoFactorEnabled: boolean;
  activeSessionsCount: number;
  emailNotificationsEnabled: boolean;
  emailNotificationPreferences: {
    securityAlerts: boolean;
    accountActivity: boolean;
  };
  activeSessions: Array<{
    id: string;
    deviceName: string;
    location: string;
    lastActive: string;
    isCurrent?: boolean;
  }>;
};

export type VerificationLevel = {
  level: 'basic' | 'enhanced' | 'premium';
  benefits: string[];
  requirements: string[];
};

export type UserSettingsData = {
  account: AccountSettings;
  premium: PremiumSettings;
  security: SecuritySettings;
  verification: VerificationLevel;
};

/**
 * Get user settings data with direct Supabase access
 * This is the optimal approach for server components
 */
export async function getUserSettingsData(): Promise<UserSettingsData> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('[Settings Service] Auth error:', authError);
      throw new Error('Not authenticated');
    }

    console.log('[Settings Service] Fetching settings for user:', user.id);
    
    // Build account data from auth (always available)
    const accountData: AccountSettings = {
      username: user.user_metadata?.username || user.email?.split('@')[0] || 'Player',
      email: user.email || 'player@example.com',
      emailVerified: user.email_confirmed_at !== null,
      legalName: user.user_metadata?.full_name || 'Player One', // Will be enhanced with KYC data
      country: user.user_metadata?.country || 'Unknown', // Start with 'Unknown' instead of null
      memberSince: user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A',
      matchesPlayed: 0,
      winRate: 0,
      referralCode: generateReferralCode(user.id),
      currentPlan: 'free',
      planName: 'Free Plan',
    };
    
    console.log('[Settings Service] Initial account data:', {
      username: accountData.username,
      email: accountData.email,
      legalName: accountData.legalName,
      country: accountData.country,
      emailVerified: accountData.emailVerified
    });
    
    // Try to enhance with database data (if tables exist)
    await enhanceWithDatabaseData(supabase, user.id, accountData);
    
    // Build other settings with enhanced database data
    const premiumData: PremiumSettings = {
      currentPlan: accountData.currentPlan as 'free' | 'plus' | 'premium',
      nextBillingDate: null,
      autoRenew: false,
    };
    
    // Try to enhance premium data with database information
    await enhancePremiumData(supabase, user.id, premiumData);
    
    const securityData: SecuritySettings = {
      passwordLastChangedDays: 0,
      twoFactorEnabled: false,
      activeSessionsCount: 1,
      emailNotificationsEnabled: true,
      emailNotificationPreferences: {
        securityAlerts: true,
        accountActivity: true,
      },
      activeSessions: [
        {
          id: 'current-device',
          deviceName: 'Current Device',
          location: 'Unknown',
          lastActive: 'Just now',
          isCurrent: true,
        },
      ],
    };
    
    const verificationLevel: VerificationLevel = {
      level: premiumData.currentPlan === 'premium' ? 'premium' : 
            premiumData.currentPlan === 'plus' ? 'enhanced' : 'basic',
      benefits: getVerificationBenefits(premiumData.currentPlan),
      requirements: getVerificationRequirements(premiumData.currentPlan),
    };
    
    const userSettings: UserSettingsData = {
      account: accountData,
      premium: premiumData,
      security: securityData,
      verification: verificationLevel,
    };
    
    console.log('[Settings Service] Settings fetched successfully');
    console.log('[Settings Service] Returning user settings:', {
      account: {
        username: userSettings.account.username,
        email: userSettings.account.email,
        legalName: userSettings.account.legalName,
        country: userSettings.account.country,
        memberSince: userSettings.account.memberSince,
        emailVerified: userSettings.account.emailVerified,
        currentPlan: userSettings.account.currentPlan,
        planName: userSettings.account.planName
      },
      premium: {
        currentPlan: userSettings.premium.currentPlan,
        nextBillingDate: userSettings.premium.nextBillingDate,
        autoRenew: userSettings.premium.autoRenew
      },
      security: userSettings.security,
      verification: userSettings.verification
    });
    
    return userSettings;
    
  } catch (error) {
    console.error('[Settings Service] Error fetching settings:', error);
    throw error;
  }
}

/**
 * Enhance account data with database information
 */
async function enhanceWithDatabaseData(
  supabase: any, 
  userId: string, 
  accountData: AccountSettings
): Promise<void> {
  try {
    // Get premium subscription
    const { data: subscription } = await supabase
      .from('user_subscriptions')
      .select(`
        *,
        premium_plans (
          name
        )
      `)
      .eq('user_id', userId)
      .eq('status', 'active')
      .maybeSingle();
    
    if (subscription) {
      accountData.currentPlan = subscription.plan_id;
      accountData.planName = subscription.premium_plans?.name || 'Free Plan';
      console.log('[Settings Service] Found premium subscription');
    }
  } catch (error) {
    console.log('[Settings Service] Premium check failed, using default');
  }
  
  try {
    // Get profile data (same approach as profile page)
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId) // Use 'id' instead of 'user_id' like profile page
      .single();
    
    console.log('[Settings Service] Profile query result:', { profile, error: profileError });
    
    if (profile) {
      console.log('[Settings Service] Processing profile data:', profile);
      console.log('[Settings Service] ALL PROFILE FIELDS:', Object.keys(profile));
      console.log('[Settings Service] COUNTRY FIELD VALUE:', profile.country);
      console.log('[Settings Service] COUNTRY FIELD TYPE:', typeof profile.country);
      console.log('[Settings Service] COUNTRY FIELD LENGTH:', profile.country?.length);
      
      // Check all possible country field names
      const possibleCountryFields = ['country', 'country_code', 'country_name', 'user_country', 'location_country'];
      const foundCountryField = possibleCountryFields.find(field => {
        const value = profile[field as keyof typeof profile];
        return value && value !== 'Unknown' && value !== '';
      });
      console.log('[Settings Service] Found country field:', foundCountryField, 'with value:', foundCountryField ? profile[foundCountryField as keyof typeof profile] : 'none');
      
      accountData.username = profile.username || accountData.username;
      accountData.legalName = profile.display_name || accountData.legalName; // Use display_name like profile page
      
      // Update country if profile has valid data (from onboarding registration)
      if (foundCountryField) {
        const countryValue = profile[foundCountryField as keyof typeof profile];
        accountData.country = countryValue as string;
        console.log('[Settings Service] Updated country from profile field', foundCountryField, ':', countryValue);
      } else if (profile.country && profile.country !== 'Unknown' && profile.country !== '') {
        accountData.country = profile.country;
        console.log('[Settings Service] Updated country from profile.country:', profile.country);
      } else {
        console.log('[Settings Service] Profile has no valid country data, keeping current:', accountData.country);
        console.log('[Settings Service] Profile.country value:', profile.country);
        console.log('[Settings Service] Profile.country type:', typeof profile.country);
      }
      
      accountData.referralCode = profile.referral_code || accountData.referralCode;
      console.log('[Settings Service] Found profile data, updated account');
    } else {
      console.log('[Settings Service] No profile data found, keeping defaults');
      console.log('[Settings Service] Profile error:', profileError);
    }
  } catch (error) {
    console.log('[Settings Service] Profile check failed, using defaults:', error);
  }
  
  // Also try to get onboarding data if profile doesn't have country
  if (!accountData.country || accountData.country === 'Unknown') {
    console.log('[Settings Service] Checking onboarding tables for country data...');
    
    // Try multiple possible onboarding table names
    const onboardingTables = [
      { name: 'user_onboarding', field: 'user_id' },
      { name: 'onboarding_data', field: 'user_id' },
      { name: 'customer_onboarding', field: 'user_id' },
      { name: 'user_registration', field: 'user_id' },
      { name: 'onboarding', field: 'user_id' },
      { name: 'profiles', field: 'id' } // Try profiles table again with different approach
    ];
    
    for (const table of onboardingTables) {
      try {
        console.log(`[Settings Service] Trying table: ${table.name} with field: ${table.field}`);
        
        const { data: onboardingData, error: onboardingError } = await supabase
          .from(table.name)
          .select('*')
          .eq(table.field, userId)
          .maybeSingle();
        
        console.log(`[Settings Service] ${table.name} query result:`, { onboardingData, error: onboardingError });
        
        if (onboardingData && !onboardingError) {
          console.log(`[Settings Service] ALL FIELDS in ${table.name}:`, Object.keys(onboardingData));
          
          // Check all possible country field names in this table
          const possibleCountryFields = ['country', 'country_code', 'country_name', 'user_country', 'location_country', 'nationality'];
          const foundCountryField = possibleCountryFields.find(field => {
            const value = onboardingData[field as keyof typeof onboardingData];
            return value && value !== 'Unknown' && value !== '';
          });
          
          if (foundCountryField) {
            const countryValue = onboardingData[foundCountryField as keyof typeof onboardingData];
            accountData.country = countryValue as string;
            console.log(`[Settings Service] Found country in ${table.name}.${foundCountryField}:`, countryValue);
            break; // Found country, no need to check other tables
          } else {
            console.log(`[Settings Service] No valid country field found in ${table.name}`);
          }
        }
      } catch (error) {
        console.log(`[Settings Service] ${table.name} check failed:`, error);
      }
    }
    
    console.log('[Settings Service] Final country after onboarding checks:', accountData.country);
  }
  
  // Try to get KYC data for legal name (if KYC table exists)
  try {
    const { data: kycData, error: kycError } = await supabase
      .from('kyc_verifications')
      .select('full_name, country, status')
      .eq('user_id', userId)
      .eq('status', 'approved')
      .maybeSingle();
    
    console.log('[Settings Service] KYC query result:', { kycData, error: kycError });
    
    if (kycData) {
      // Use KYC data for legal name if available
      if (kycData.full_name) {
        accountData.legalName = kycData.full_name;
        console.log('[Settings Service] Using legal name from KYC:', kycData.full_name);
      }
      
      // Use KYC data for country if profile doesn't have it
      if (kycData.country && kycData.country !== 'Unknown' && kycData.country !== '') {
        accountData.country = kycData.country;
        console.log('[Settings Service] Using country from KYC:', kycData.country);
      }
    } else {
      console.log('[Settings Service] No KYC data found, keeping current values');
    }
  } catch (error) {
    console.log('[Settings Service] KYC check failed, using defaults:', error);
  }
  
  try {
    // Get statistics
    const { data: statistics } = await supabase
      .from('profile_statistics')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (statistics) {
      accountData.matchesPlayed = statistics.matches_played || 0;
      const matchesPlayed = statistics.matches_played || 0;
      const matchesWon = statistics.matches_won || 0;
      accountData.winRate = matchesPlayed > 0 ? Math.round((matchesWon / matchesPlayed) * 100) : 0;
      console.log('[Settings Service] Found statistics data');
    }
  } catch (error) {
    console.log('[Settings Service] Statistics check failed, using defaults');
  }
  
  // Final fallback: If country is still null, set to 'Unknown' for display
  if (!accountData.country || accountData.country === '') {
    accountData.country = 'Unknown';
    console.log('[Settings Service] Country still null/empty, set to Unknown');
  }
  
  console.log('[Settings Service] Final account data:', {
    username: accountData.username,
    email: accountData.email,
    legalName: accountData.legalName,
    country: accountData.country,
    memberSince: accountData.memberSince,
    matchesPlayed: accountData.matchesPlayed,
    winRate: accountData.winRate,
    referralCode: accountData.referralCode,
    emailVerified: accountData.emailVerified,
    currentPlan: accountData.currentPlan,
    planName: accountData.planName
  });
}

/**
 * Get verification benefits based on plan
 */
function getVerificationBenefits(plan: string): string[] {
  switch (plan) {
    case 'premium':
      return ['Priority support', 'Exclusive tournaments', '4x XP boost', 'Custom avatars'];
    case 'plus':
      return ['Priority support', '2x XP boost', 'Custom avatars'];
    default:
      return ['Basic features'];
  }
}

/**
 * Get verification requirements based on plan
 */
function getVerificationRequirements(plan: string): string[] {
  switch (plan) {
    case 'premium':
      return ['Email verification', 'Phone verification', 'Identity verification'];
    case 'plus':
      return ['Email verification', 'Phone verification'];
    default:
      return ['Email verification'];
  }
}

/**
 * Enhance premium data with database information
 */
async function enhancePremiumData(
  supabase: any, 
  userId: string, 
  premiumData: PremiumSettings
): Promise<void> {
  try {
    console.log('[Settings Service] Enhancing premium data for user:', userId);
    
    // Get active subscription
    const { data: subscription, error: subscriptionError } = await supabase
      .from('user_subscriptions')
      .select(`
        *,
        premium_plans (
          id,
          name,
          price,
          billing_interval,
          features
        )
      `)
      .eq('user_id', userId)
      .eq('status', 'active')
      .maybeSingle();
    
    console.log('[Settings Service] Subscription query result:', { subscription, error: subscriptionError });
    
    if (subscription && !subscriptionError) {
      // Update premium data with real subscription info
      premiumData.currentPlan = subscription.plan_id as 'free' | 'plus' | 'premium';
      
      // Format next billing date
      if (subscription.next_billing_date) {
        const billingDate = new Date(subscription.next_billing_date);
        premiumData.nextBillingDate = billingDate.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
      
      premiumData.autoRenew = subscription.auto_renew || false;
      
      console.log('[Settings Service] Enhanced premium data:', {
        currentPlan: premiumData.currentPlan,
        nextBillingDate: premiumData.nextBillingDate,
        autoRenew: premiumData.autoRenew
      });
    } else {
      console.log('[Settings Service] No active subscription found, using defaults');
    }
  } catch (error) {
    console.log('[Settings Service] Premium data enhancement failed, using defaults:', error);
  }
  
  // Try to get billing history if subscription exists
  if (premiumData.currentPlan !== 'free') {
    try {
      const { data: billingHistory, error: billingError } = await supabase
        .from('billing_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(5);
      
      console.log('[Settings Service] Billing history query result:', { billingHistory, error: billingError });
      
      if (billingHistory && !billingError) {
        console.log('[Settings Service] Found billing history:', billingHistory.length, 'records');
      }
    } catch (error) {
      console.log('[Settings Service] Billing history check failed:', error);
    }
  }
}

/**
 * Generate referral code
 */
function generateReferralCode(userId: string): string {
  const timestamp = Date.now().toString(36);
  const userHash = userId.slice(-6).toUpperCase();
  return `WIN-${userHash}-${timestamp}`.toUpperCase();
}

/**
 * Mutation functions - These should use API routes
 * These are called from client components
 */

export async function updateAccountSettings(
  userId: string,
  updates: {
    legalName?: string;
    country?: string;
  }
): Promise<void> {
  // This should call the API route
  // Keep this for server-side mutations if needed
  const response = await fetch('/api/settings/account', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  
  if (!response.ok) {
    throw new Error('Failed to update account settings');
  }
}

/**
 * Update premium subscription settings
 */
export async function updatePremiumSettings(
  userId: string,
  updates: {
    autoRenew?: boolean;
    plan?: 'free' | 'plus' | 'premium';
  }
): Promise<void> {
  console.log('[Settings Service] Updating premium settings:', { userId, updates });
  
  // For plan changes, redirect to billing page
  if (updates.plan && updates.plan !== 'free') {
    // This should integrate with your payment provider (Stripe, etc.)
    throw new Error('Plan changes must be handled through billing page');
  }
  
  // For auto-renew changes, call the API route
  if (updates.autoRenew !== undefined) {
    const response = await fetch('/api/settings/premium/auto-renew', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ autoRenew: updates.autoRenew }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update auto-renew settings');
    }
    
    console.log('[Settings Service] Auto-renew updated successfully');
  }
}

/**
 * Cancel premium subscription
 */
export async function cancelPremiumSubscription(userId: string): Promise<void> {
  console.log('[Settings Service] Cancelling premium subscription for user:', userId);
  
  const response = await fetch('/api/settings/premium/cancel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to cancel subscription');
  }
  
  console.log('[Settings Service] Subscription cancelled successfully');
}

/**
 * Get billing history for premium user
 */
export async function getBillingHistory(userId: string): Promise<any[]> {
  console.log('[Settings Service] Fetching billing history for user:', userId);
  
  const response = await fetch(`/api/settings/premium/billing-history?userId=${userId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch billing history');
  }
  
  const data = await response.json();
  console.log('[Settings Service] Billing history fetched:', data.length, 'records');
  
  return data;
}

/**
 * Reactivate cancelled subscription
 */
export async function reactivatePremiumSubscription(userId: string): Promise<void> {
  console.log('[Settings Service] Reactivating premium subscription for user:', userId);
  
  const response = await fetch('/api/settings/premium/reactivate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to reactivate subscription');
  }
  
  console.log('[Settings Service] Subscription reactivated successfully');
}

export async function changeUserEmail(
  userId: string,
  newEmail: string
): Promise<void> {
  // This should call the API route
  const response = await fetch('/api/settings/email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: newEmail }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to change email');
  }
}
