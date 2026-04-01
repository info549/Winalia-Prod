import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Mock POST /api/user/sessions/revoke-others
// In a real implementation you would:
// - Identify the current session from the token
// - Delete/revoke all other sessions for this user from your session store
// - Optionally notify other devices or invalidate refresh tokens

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    // eslint-disable-next-line no-console
    console.log('Revoking all other sessions for token', token);

    // Mock: pretend revocation succeeded
    return NextResponse.json({ ok: true });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in POST /api/user/sessions/revoke-others', error);
    return NextResponse.json({ message: 'Failed to revoke other sessions' }, { status: 500 });
  }
}