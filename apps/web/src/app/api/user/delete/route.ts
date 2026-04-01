import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Mock POST /api/user/delete
// In a real implementation you would:
// - Validate the authenticated user from the token/session
// - Re-authenticate by verifying the provided current password
// - Enforce server-side rate limits (e.g. 1 request per 30 days)
// - Mark the account as "pending deletion" in your database
// - Schedule a background job to permanently delete after a 30-day grace period
// - Send a confirmation email with details about the grace period and how to cancel

const DELETION_GRACE_PERIOD_DAYS = 30;
const DELETION_RATE_LIMIT_MS = DELETION_GRACE_PERIOD_DAYS * 24 * 60 * 60 * 1000;

// In-memory log of deletion requests keyed by auth token.
// NOTE: This is only for demo and will NOT persist across deployments.
const deletionRequestLog = new Map<string, number>();

function mockValidateCurrentPassword(currentPassword: string): boolean {
  if (!currentPassword.trim()) return false;

  // Treat one specific value as invalid to exercise error states.
  if (currentPassword === 'wrong-password') return false;

  return true;
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const { currentPassword } = body as { currentPassword?: string };

    if (!currentPassword || typeof currentPassword !== 'string') {
      return NextResponse.json({ message: 'Current password is required' }, { status: 400 });
    }

    const isValid = mockValidateCurrentPassword(currentPassword);
    if (!isValid) {
      return NextResponse.json({ message: 'Current password is incorrect' }, { status: 400 });
    }

    const now = Date.now();
    const lastRequestedAt = token ? deletionRequestLog.get(token) : undefined;

    if (token && typeof lastRequestedAt === 'number') {
      const elapsed = now - lastRequestedAt;
      if (elapsed < DELETION_RATE_LIMIT_MS) {
        const remainingMs = DELETION_RATE_LIMIT_MS - elapsed;
        const remainingDays = Math.ceil(remainingMs / (24 * 60 * 60 * 1000));

        return NextResponse.json(
          {
            message: 'A deletion request has already been scheduled. You can only request deletion once every 30 days.',
            gracePeriodDays: DELETION_GRACE_PERIOD_DAYS,
            retryAfterDays: remainingDays,
          },
          { status: 429 },
        );
      }
    }

    if (token) {
      deletionRequestLog.set(token, now);
    }

    // eslint-disable-next-line no-console
    console.log(
      '[delete] Account scheduled for deletion in',
      DELETION_GRACE_PERIOD_DAYS,
      'days for token',
      token,
      'at',
      new Date(now).toISOString(),
    );

    // Stub: send confirmation email. Replace with real email integration.
    // eslint-disable-next-line no-console
    console.log('[delete] Sending account deletion confirmation email for token', token);

    return NextResponse.json({
      message: 'Account scheduled for deletion',
      gracePeriodDays: DELETION_GRACE_PERIOD_DAYS,
      emailConfirmationSent: true,
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in POST /api/user/delete', error);
    return NextResponse.json({ message: 'Failed to schedule account deletion' }, { status: 500 });
  }
}