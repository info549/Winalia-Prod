import { cookies } from 'next/headers';
import { z } from 'zod';

export const activeSessionSchema = z.object({
  id: z.string(),
  deviceName: z.string(),
  location: z.string(),
  lastActive: z.string(),
  isCurrent: z.boolean().optional(),
});

export const activeSessionsSchema = z.array(activeSessionSchema);

export type ActiveSession = z.infer<typeof activeSessionSchema>;

export async function getActiveSessions(): Promise<ActiveSession[]> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    const response = await fetch('/api/user/sessions', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch active sessions (${response.status})`);
    }

    const json = await response.json();
    const parsed = activeSessionsSchema.safeParse(json);

    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => issue.message).join(', ');
      throw new Error(`Invalid active sessions response: ${issues}`);
    }

    return parsed.data;
  } catch (error) {
    console.error('getActiveSessions error', error);
    return [];
  }
}