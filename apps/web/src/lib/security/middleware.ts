// Security utilities for input sanitization and security headers

// XSS protection - sanitize HTML input
export function sanitizeHtml(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  return input
    // Remove potentially dangerous characters
    .replace(/[<>]/g, '')
    // Remove script tags and event handlers
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    // Remove excessive whitespace
    .trim();
}

// Username sanitization
export function sanitizeUsername(username: string): string {
  if (typeof username !== 'string') {
    return '';
  }

  return username
    // Only allow alphanumeric, underscore, hyphen
    .replace(/[^a-zA-Z0-9_-]/g, '')
    // Trim whitespace
    .trim()
    // Limit length
    .substring(0, 30);
}

// Email sanitization
export function sanitizeEmail(email: string): string {
  if (typeof email !== 'string') {
    return '';
  }

  return email
    .toLowerCase()
    .trim()
    // Remove potentially dangerous characters
    .replace(/[<>]/g, '')
    .substring(0, 254); // RFC 5321 limit
}

// Display name sanitization
export function sanitizeDisplayName(displayName: string): string {
  if (typeof displayName !== 'string') {
    return '';
  }

  return displayName
    // Remove HTML tags and scripts
    .replace(/<[^>]*>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    // Remove excessive whitespace
    .replace(/\s+/g, ' ')
    .trim()
    // Limit length
    .substring(0, 50);
}

// Bio/description sanitization
export function sanitizeBio(bio: string): string {
  if (typeof bio !== 'string') {
    return '';
  }

  return bio
    // Remove HTML tags and scripts
    .replace(/<[^>]*>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    // Allow line breaks but limit excessive whitespace
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]+/g, ' ')
    .trim()
    // Limit length
    .substring(0, 500);
}

// URL sanitization for user-provided URLs
export function sanitizeUrl(url: string): string {
  if (typeof url !== 'string') {
    return '';
  }

  try {
    // Basic URL validation
    const trimmed = url.trim();
    if (!trimmed) return '';

    // Ensure protocol is safe
    let safeUrl = trimmed;
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      safeUrl = 'https://' + trimmed;
    }

    const urlObj = new URL(safeUrl);
    
    // Only allow safe protocols
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return '';
    }

    // Remove potentially dangerous query parameters
    const safeParams = new URLSearchParams();
    for (const [key, value] of urlObj.searchParams) {
      // Skip dangerous parameters
      if (!key.toLowerCase().includes('script') && 
          !key.toLowerCase().includes('javascript') &&
          !key.toLowerCase().includes('data')) {
        safeParams.set(key, value);
      }
    }

    urlObj.search = safeParams.toString();
    return urlObj.toString();
  } catch {
    return '';
  }
}

// Security headers configuration
export const SECURITY_HEADERS = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://api.supabase.co https://*.supabase.co",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join('; '),
  
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': [
    'camera=()',
    'microphone=()',
    'geolocation=()',
    'payment=()',
    'usb=()',
    'magnetometer=()',
    'gyroscope=()',
    'accelerometer=()',
    'ambient-light-sensor=()',
    'autoplay=()',
    'encrypted-media=()',
    'fullscreen=(self)',
    'picture-in-picture=(self)'
  ].join(', '),
  
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin'
};

// Input validation utilities
export class InputValidator {
  static validateUsername(username: string): { valid: boolean; error?: string } {
    if (!username || typeof username !== 'string') {
      return { valid: false, error: 'Username is required' };
    }

    const sanitized = sanitizeUsername(username);
    
    if (sanitized.length < 3) {
      return { valid: false, error: 'Username must be at least 3 characters' };
    }

    if (sanitized.length > 30) {
      return { valid: false, error: 'Username must be less than 30 characters' };
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(sanitized)) {
      return { valid: false, error: 'Username can only contain letters, numbers, underscores, and hyphens' };
    }

    return { valid: true };
  }

  static validateEmail(email: string): { valid: boolean; error?: string } {
    if (!email || typeof email !== 'string') {
      return { valid: false, error: 'Email is required' };
    }

    const sanitized = sanitizeEmail(email);
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(sanitized)) {
      return { valid: false, error: 'Please enter a valid email address' };
    }

    return { valid: true };
  }

  static validateDisplayName(displayName: string): { valid: boolean; error?: string } {
    if (!displayName || typeof displayName !== 'string') {
      return { valid: false, error: 'Display name is required' };
    }

    const sanitized = sanitizeDisplayName(displayName);
    
    if (sanitized.length < 2) {
      return { valid: false, error: 'Display name must be at least 2 characters' };
    }

    if (sanitized.length > 50) {
      return { valid: false, error: 'Display name must be less than 50 characters' };
    }

    return { valid: true };
  }

  static validateBio(bio: string): { valid: boolean; error?: string } {
    if (!bio || typeof bio !== 'string') {
      return { valid: true }; // Bio is optional
    }

    const sanitized = sanitizeBio(bio);
    
    if (sanitized.length > 500) {
      return { valid: false, error: 'Bio must be less than 500 characters' };
    }

    return { valid: true };
  }
}

// CSRF protection utilities
export class CSRFProtection {
  private static readonly TOKEN_LENGTH = 32;
  private static readonly COOKIE_NAME = 'csrf_token';
  private static readonly HEADER_NAME = 'x-csrf-token';

  static generateToken(): string {
    const array = new Uint8Array(this.TOKEN_LENGTH);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  static validateToken(requestToken: string, sessionToken: string): boolean {
    if (!requestToken || !sessionToken) {
      return false;
    }

    // Use timing-safe comparison
    if (requestToken.length !== sessionToken.length) {
      return false;
    }

    let result = 0;
    for (let i = 0; i < requestToken.length; i++) {
      result |= requestToken.charCodeAt(i) ^ sessionToken.charCodeAt(i);
    }

    return result === 0;
  }

  static getCookieName(): string {
    return this.COOKIE_NAME;
  }

  static getHeaderName(): string {
    return this.HEADER_NAME;
  }
}
