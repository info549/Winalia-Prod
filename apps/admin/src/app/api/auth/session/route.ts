import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

function getJWTSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret && process.env.NODE_ENV === 'production') {
    throw new Error(
      'CRITICAL SECURITY ERROR: JWT_SECRET environment variable must be set in production. ' +
      'Generate a secure secret with: openssl rand -base64 32'
    );
  }
  return new TextEncoder().encode(secret || 'dev-secret-only-for-local-development');
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('admin_session')?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    // Verify JWT signature and expiration
    const { payload } = await jwtVerify(token, getJWTSecret());

    // Return user data from verified token
    return NextResponse.json({
      user: {
        id: payload.userId as string,
        email: payload.email as string,
        role: payload.role as string,
        name: payload.name as string,
        avatarUrl: payload.avatarUrl as string | undefined,
      },
    });
  } catch (error) {
    // Invalid or expired token
    return NextResponse.json({ user: null });
  }
}