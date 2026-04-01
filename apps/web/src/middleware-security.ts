import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SECURITY_HEADERS } from './lib/security/middleware';

export function securityMiddleware(request: NextRequest): NextResponse | null {
  const response = NextResponse.next();

  // Add security headers
  Object.entries(SECURITY_HEADERS).forEach(([header, value]) => {
    response.headers.set(header, value);
  });

  // Block suspicious user agents
  const pathname = request.nextUrl.pathname;
  const userAgent = request.headers.get('user-agent') || '';
  const suspiciousPatterns = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /scraper/i,
    /curl/i,
    /wget/i,
    /python/i,
    /java/i,
    /perl/i,
    /php/i,
  ];

  // Allow legitimate bots for specific routes
  if (!pathname.startsWith('/api/') && suspiciousPatterns.some(pattern => pattern.test(userAgent))) {
    return new NextResponse('Access denied', { status: 403 });
  }

  return null; // Continue with normal processing
}
