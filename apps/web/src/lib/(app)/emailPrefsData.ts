import { cookies } from 'next/headers';
import { z } from 'zod';

export const emailPrefsSchema = z.object({
  securityAlerts: z.boolean(),
  accountActivity: z.boolean(),
});

export type EmailPrefs = z.infer<typeof emailPrefsSchema>;

export async function getEmailPrefs(): Promise<EmailPrefs | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    const response = await fetch('/api/user/email-prefs', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch email preferences (${response.status})`);
    }

    const json = await response.json();
    const parsed = emailPrefsSchema.safeParse(json);

    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => issue.message).join(', ');
      throw new Error(`Invalid email preferences response: ${issues}`);
    }

    return parsed.data;
  } catch (error) {
    console.error('getEmailPrefs error', error);
    return null;
  }
}

export async function updateEmailPrefs(prefs: EmailPrefs): Promise<EmailPrefs | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    const response = await fetch('/api/user/email-prefs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(prefs),
    });

    if (!response.ok) {
      throw new Error(`Failed to update email preferences (${response.status})`);
    }

    const json = await response.json();
    const parsed = emailPrefsSchema.safeParse(json);

    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => issue.message).join(', ');
      throw new Error(`Invalid email preferences response: ${issues}`);
    }

    return parsed.data;
  } catch (error) {
    console.error('updateEmailPrefs error', error);
    return null;
  }
}