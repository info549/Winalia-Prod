import DOMPurify from 'isomorphic-dompurify';

export interface SanitizeOptions {
  allowedTags?: string[];
  allowedAttributes?: string[];
}

/**
 * Sanitize HTML content to prevent XSS attacks
 * Uses DOMPurify to remove malicious code while preserving safe formatting
 */
export function sanitizeHTML(html: string, options?: SanitizeOptions): string {
  const config = {
    ALLOWED_TAGS: options?.allowedTags || [
      'p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'a', 'blockquote', 'code', 'pre', 'img', 'span', 'div'
    ],
    ALLOWED_ATTR: options?.allowedAttributes || [
      'href', 'src', 'alt', 'title', 'class'
    ],
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
  };

  return DOMPurify.sanitize(html, config);
}

/**
 * Strict sanitization for user-generated content
 * Only allows basic text formatting, no links or images
 */
export function sanitizeUserContent(html: string): string {
  return sanitizeHTML(html, {
    allowedTags: ['p', 'br', 'strong', 'em', 'u', 'ul', 'ol', 'li'],
    allowedAttributes: ['class'],
  });
}

/**
 * Sanitize plain text input (search queries, form inputs)
 */
export function sanitizeInput(input: string, maxLength = 1000): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .slice(0, maxLength); // Enforce length limit
}

/**
 * Sanitize email addresses
 */
export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim().slice(0, 254);
}

/**
 * Sanitize search queries
 */
export function sanitizeSearchQuery(query: string): string {
  return query
    .trim()
    .replace(/[<>'"]/g, '') // Remove quotes and brackets
    .slice(0, 100);
}