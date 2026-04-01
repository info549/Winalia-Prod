import { NextRequest, NextResponse } from 'next/server';
import { validateCSRFToken } from './csrf';

/**
 * Higher-order function to wrap API route handlers with CSRF protection
 * Only validates CSRF tokens for state-changing HTTP methods (POST, PUT, DELETE, PATCH)
 */
export function withCSRF(
  handler: (req: NextRequest) => Promise<NextResponse>
) {
  return async (req: NextRequest) => {
    // Only validate CSRF for state-changing methods
    if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
      const csrfHeader = req.headers.get('x-csrf-token');
      const csrfCookie = req.cookies.get('csrf_token')?.value;

      if (!csrfHeader || !csrfCookie || !validateCSRFToken(csrfHeader, csrfCookie)) {
        return NextResponse.json(
          { success: false, error: 'Invalid or missing CSRF token' },
          { status: 403 }
        );
      }
    }

    return handler(req);
  };
}