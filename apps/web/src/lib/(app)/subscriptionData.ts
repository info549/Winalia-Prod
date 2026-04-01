import { cookies } from 'next/headers';
import { z } from 'zod';

const SUBSCRIPTION_ENDPOINT = '/api/user/subscription';

export const revalidate = 60;

const billingSchema = z.object({
  /** ISO date string for the next billing date, or null when not applicable (e.g. free plan). */
  nextBillingDate: z.string().nullable(),
  /** Whether the subscription will auto-renew at the end of the current period. */
  autoRenew: z.boolean().optional().default(false),
});

export const subscriptionSchema = z.object({
  /** Current subscription plan for the user. */
  plan: z.enum(['free', 'premium']),
  billing: billingSchema,
});

export type SubscriptionData = z.infer<typeof subscriptionSchema>;

export async function getSubscriptionData(): Promise<SubscriptionData> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    const response = await fetch(SUBSCRIPTION_ENDPOINT, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch subscription data (${response.status})`);
    }

    const json = await response.json();
    const parsed = subscriptionSchema.safeParse(json);

    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => issue.message).join(', ');
      throw new Error(`Invalid subscription response: ${issues}`);
    }

    return parsed.data;
  } catch (error) {
    console.error('getSubscriptionData error', error);

    // Fallback: treat the user as on the free plan with no billing cycle.
    const fallback: SubscriptionData = {
      plan: 'free',
      billing: {
        nextBillingDate: null,
        autoRenew: false,
      },
    };

    return fallback;
  }
}