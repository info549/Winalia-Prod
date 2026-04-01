import { NextResponse } from 'next/server';
import { generateCSRFToken } from '@/lib/csrf';

/**
 * Generate and return a CSRF token
 * Sets the token in an HttpOnly cookie and returns it in the response
 */
export async function GET() {
  try {
    const token = generateCSRFToken();
    
    if (!token) {
      console.error('Failed to generate CSRF token');
      return NextResponse.json(
        { error: 'Failed to generate CSRF token' },
        { status: 500 }
      );
    }
    
    const response = NextResponse.json({ token });
    
    // Set CSRF token in HttpOnly cookie
    response.cookies.set('csrf_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 86400, // 24 hours
      path: '/',
    });
    
    return response;
  } catch (error) {
    console.error('CSRF endpoint error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}