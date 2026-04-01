import { NextResponse } from 'next/server';

// Simple in-memory tracker to simulate sending and resending emails.
// In a real implementation, you would integrate with your email provider here.

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { email, resend } = body as { email?: string; resend?: boolean };

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Simulate some minimal work; replace with real email sending logic.
    // eslint-disable-next-line no-console
    console.log(`${resend ? 'Resending' : 'Sending'} verification email to`, email);

    return NextResponse.json({ ok: true, email, resent: Boolean(resend) });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in /api/user/email', error);
    return NextResponse.json({ error: 'Failed to process email request' }, { status: 500 });
  }
}