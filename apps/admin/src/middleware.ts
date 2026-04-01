import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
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

// Admin routes that require authentication
const PROTECTED_ROUTES = [
  '/users',
  '/blog',
  '/shop',
  '/matches',
  '/disputes',
  '/kyc',
  '/staff',
  '/support',
  '/wallets',
  '/deposits',
  '/withdrawals',
  '/settings',
  '/profits',
];

// Routes accessible only to journalists (blog-related)
const JOURNALIST_ALLOWED_ROUTES = [
  '/blog',
  '/blog/dashboard',
  '/blog/review',
  '/blog/my',
  '/blog/new',
  '/blog/settings',
  '/blog/audit',
];

/**
 * Next.js Edge Middleware for server-side route protection
 * 
 * This middleware runs on Vercel Edge before any page is rendered,
 * ensuring routes are protected even if JavaScript is disabled.
 * 
 * Security features:
 * - Verifies JWT signature (prevents forgery)
 * - Checks token expiration
 * - Validates role-based access
 * - HttpOnly cookies (prevents XSS theft)
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for public routes and static assets
  if (
    pathname === '/auth' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  // Check if route requires protection
  const isProtectedRoute = PROTECTED_ROUTES.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  // Get JWT token from HttpOnly cookie
  const token = request.cookies.get('admin_session')?.value;
  
  if (!token) {
    // No token - redirect to auth
    const url = request.nextUrl.clone();
    url.pathname = '/auth';
    return NextResponse.redirect(url);
  }

  try {
    // Verify JWT signature and expiration
    const { payload } = await jwtVerify(token, getJWTSecret());

    // Validate payload structure
    if (!payload.userId || !payload.role) {
      // Invalid token payload
      const url = request.nextUrl.clone();
      url.pathname = '/auth';
      const response = NextResponse.redirect(url);
      response.cookies.delete('admin_session');
      return response;
    }

    // Check role-based access for journalists
    if (payload.role === 'journalist') {
      const isBlogRoute = JOURNALIST_ALLOWED_ROUTES.some(route => 
        pathname === route || pathname.startsWith(`${route}/`)
      );
      
      if (!isBlogRoute) {
        // Journalist trying to access non-blog route - redirect to blog
        const url = request.nextUrl.clone();
        url.pathname = '/blog';
        return NextResponse.redirect(url);
      }
    }

    // Token valid - allow access
    return NextResponse.next();
  } catch (error) {
    // Invalid or expired token - redirect to auth
    const url = request.nextUrl.clone();
    url.pathname = '/auth';
    const response = NextResponse.redirect(url);
    response.cookies.delete('admin_session');
    return response;
  }
}

/**
 * Matcher configuration
 * Applies middleware to all routes except:
 * - Static files (_next/static)
 * - Image optimization (_next/image)
 * - Favicon
 * - Image files (svg, png, jpg, etc.)
 */
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};