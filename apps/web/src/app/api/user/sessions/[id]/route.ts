import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

// Mock DELETE /api/user/sessions/[id]
// In a real implementation you would:
// - Validate the authenticated user from the token/session
// - Look up the session in your session store
// - Revoke/delete that session record
// - Potentially notify other systems (e.g. invalidate refresh tokens)

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const { id: sessionId } = await context.params;

    if (!sessionId) {
      return NextResponse.json({ message: 'Session id is required' }, { status: 400 });
    }

    // eslint-disable-next-line no-console
    console.log('Revoking session', sessionId, 'for token', token);

    // For this mock, we just pretend revocation succeeded.
    return NextResponse.json({ ok: true });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in DELETE /api/user/sessions/[id]', error);
    return NextResponse.json({ message: 'Failed to revoke session' }, { status: 500 });
  }
}