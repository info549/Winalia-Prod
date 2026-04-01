import { NextRequest, NextResponse } from 'next/server';
import { withCSRF } from '@/lib/withCSRF';

async function logoutHandler(request: NextRequest) {
  const response = NextResponse.json({ success: true });
  
  // Clear HttpOnly cookie by setting it to expire immediately
  response.cookies.set('admin_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0, // Expire immediately
    path: '/',
  });
  
  return response;
}

// Export with CSRF protection
export const POST = withCSRF(logoutHandler);