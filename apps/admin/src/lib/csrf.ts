/**
 * Generate a cryptographically secure CSRF token
 * Uses Web Crypto API for Edge runtime compatibility
 */
export function generateCSRFToken(): string {
  // Use Web Crypto API (works in both Node and Edge runtime)
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Validate CSRF token using constant-time comparison
 * to prevent timing attacks
 */
export function validateCSRFToken(token: string, cookieToken: string): boolean {
  if (!token || !cookieToken) return false;
  
  // Constant-time comparison to prevent timing attacks
  if (token.length !== cookieToken.length) return false;
  
  let result = 0;
  for (let i = 0; i < token.length; i++) {
    result |= token.charCodeAt(i) ^ cookieToken.charCodeAt(i);
  }
  
  return result === 0;
}