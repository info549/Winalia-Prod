import { getUserSettingsData } from '@/lib/(app)/settings/service';
import { z } from 'zod';

export const revalidate = 60;

// Zod schemas for validation (keeping for type safety)
const accountSettingsSchema = z.object({
  username: z.string(),
  email: z.string().email(),
  legalName: z.string(),
  country: z.string(),
  memberSince: z.string(),
  matchesPlayed: z.number().int().nonnegative(),
  winRate: z.number().min(0).max(100),
  referralCode: z.string(),
  emailVerified: z.boolean(),
  currentPlan: z.string(),
  planName: z.string(),
});

const premiumSettingsSchema = z.object({
  currentPlan: z.enum(['free', 'plus', 'premium']),
  nextBillingDate: z.string().nullable(),
  autoRenew: z.boolean().optional().default(false),
});

const activeSessionSchema = z.object({
  id: z.string(),
  deviceName: z.string(),
  location: z.string(),
  lastActive: z.string(),
  isCurrent: z.boolean().optional(),
});

const emailNotificationPreferencesSchema = z.object({
  securityAlerts: z.boolean(),
  accountActivity: z.boolean(),
});

const securitySettingsSchema = z.object({
  passwordLastChangedDays: z.number().int().nonnegative(),
  twoFactorEnabled: z.boolean(),
  activeSessionsCount: z.number().int().nonnegative(),
  emailNotificationsEnabled: z.boolean(),
  emailNotificationPreferences: emailNotificationPreferencesSchema.default({
    securityAlerts: true,
    accountActivity: true,
  }),
  activeSessions: z.array(activeSessionSchema).default([]),
});

const verificationLevelSchema = z.object({
  level: z.enum(['basic', 'enhanced', 'premium']),
  benefits: z.array(z.string()),
  requirements: z.array(z.string()),
});

export const userSettingsSchema = z.object({
  account: accountSettingsSchema,
  premium: premiumSettingsSchema,
  security: securitySettingsSchema,
  verification: verificationLevelSchema,
});

export type UserSettingsData = z.infer<typeof userSettingsSchema>;

/**
 * Get user settings data using the service layer
 * This is the optimal approach - direct database access for server components
 */
export async function getUserSettingsDataWithValidation(): Promise<UserSettingsData> {
  try {
    console.log('[User Settings Data] Fetching settings via service layer');
    
    // Get data from service layer (direct database access)
    const settings = await getUserSettingsData();
    
    console.log('[User Settings Data] Raw settings from service:', settings);
    
    // Validate with Zod for type safety
    const validatedSettings = userSettingsSchema.parse(settings);
    
    console.log('[User Settings Data] Settings fetched and validated successfully');
    console.log('[User Settings Data] Final account data:', validatedSettings.account);
    
    return validatedSettings;
    
  } catch (error) {
    console.error('[User Settings Data] Error fetching settings:', error);
    console.error('[User Settings Data] Error details:', {
      message: (error as Error)?.message,
      stack: (error as Error)?.stack,
      name: (error as Error)?.name,
      error: error
    });
    
    // Return fallback data for better UX
    console.log('[User Settings Data] Returning fallback data due to error');
    const fallback: UserSettingsData = {
      account: {
        username: 'Player',
        email: 'player@example.com',
        legalName: 'Player One',
        country: 'Unknown', // This is the hardcoded fallback!
        memberSince: 'N/A',
        matchesPlayed: 0,
        winRate: 0,
        referralCode: 'WIN-XXXX-0000',
        emailVerified: false,
        currentPlan: 'free',
        planName: 'Free Plan',
      },
      premium: {
        currentPlan: 'free',
        nextBillingDate: null,
        autoRenew: false,
      },
      security: {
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
      },
      verification: {
        level: 'basic',
        benefits: ['Basic features'],
        requirements: ['Email verification'],
      },
    };
    
    return fallback;
  }
}

// Export the main function for backward compatibility
export { getUserSettingsDataWithValidation as getUserSettingsData };