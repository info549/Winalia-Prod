import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import { mockAdminUsers, mockStaffMembers } from '@/data/mockData';
import { checkRateLimit } from '@/lib/rateLimit';
import { withCSRF } from '@/lib/withCSRF';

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

async function loginHandler(request: NextRequest) {
  try {
    // Get IP address for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';

    // Check rate limit (5 attempts per 15 minutes)
    const rateLimit = checkRateLimit(ip);
    
    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil((rateLimit.resetAt - Date.now()) / 1000);
      return NextResponse.json(
        { 
          success: false, 
          error: 'Too many login attempts. Please try again later.',
          retryAfter,
        },
        { 
          status: 429,
          headers: {
            'Retry-After': String(retryAfter),
            'X-RateLimit-Limit': '5',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(Math.floor(rateLimit.resetAt / 1000)),
          },
        }
      );
    }

    const { email, password } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Find user in mock data (check both admin users and staff members)
    const adminUser = mockAdminUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    const staffMember = mockStaffMembers.find(s => s.email.toLowerCase() === email.toLowerCase());
    
    const foundUser = adminUser || (staffMember ? {
      id: staffMember.id,
      name: staffMember.name,
      email: staffMember.email,
      role: staffMember.role,
      avatarUrl: staffMember.avatarUrl,
      lastLoginAt: new Date().toISOString(),
    } : null);

    // Check if user exists and password is correct
    if (!foundUser || (password !== 'admin123' && password !== 'password')) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Create signed JWT token (expires in 24 hours)
    const token = await new SignJWT({
      userId: foundUser.id,
      email: foundUser.email,
      role: foundUser.role,
      name: foundUser.name,
      avatarUrl: foundUser.avatarUrl,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('24h')
      .sign(getJWTSecret());

    // Create response with user data
    const response = NextResponse.json({
      success: true,
      user: foundUser,
      role: foundUser.role,
    });

    // Set HttpOnly cookie (cannot be accessed by JavaScript)
    response.cookies.set('admin_session', token, {
      httpOnly: true,        // Cannot be accessed by JavaScript - prevents XSS attacks
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'strict',    // CSRF protection
      maxAge: 86400,         // 24 hours in seconds
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred during login' },
      { status: 500 }
    );
  }
}

// Export with CSRF protection
export const POST = withCSRF(loginHandler);