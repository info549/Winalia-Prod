import type { RateLimitConfig } from './distributed';

/**
 * Rate limit configurations for different endpoints
 * Organized by endpoint type and severity
 */
export const RATE_LIMIT_CONFIGS: Record<string, RateLimitConfig> = {
  // Authentication endpoints (strict limits)
  login: {
    limit: 5,
    window: 900, // 15 minutes
    keyPrefix: 'auth:login',
  },
  
  passwordReset: {
    limit: 3,
    window: 3600, // 1 hour
    keyPrefix: 'auth:reset',
  },

  // API endpoints (moderate limits)
  api: {
    limit: 100,
    window: 60, // 1 minute
    keyPrefix: 'api:general',
  },

  // Mutation endpoints (strict limits to prevent abuse)
  mutation: {
    limit: 20,
    window: 60, // 1 minute
    keyPrefix: 'api:mutation',
  },

  // Critical mutations (very strict)
  criticalMutation: {
    limit: 10,
    window: 60, // 1 minute
    keyPrefix: 'api:critical',
  },

  // Export endpoints (very strict due to resource intensity)
  export: {
    limit: 5,
    window: 3600, // 1 hour
    keyPrefix: 'api:export',
  },

  // Search endpoints (moderate)
  search: {
    limit: 30,
    window: 60, // 1 minute
    keyPrefix: 'api:search',
  },

  // Upload endpoints (strict)
  upload: {
    limit: 10,
    window: 300, // 5 minutes
    keyPrefix: 'api:upload',
  },
};

/**
 * Get rate limit config by endpoint type
 */
export function getRateLimitConfig(endpoint: keyof typeof RATE_LIMIT_CONFIGS): RateLimitConfig {
  return RATE_LIMIT_CONFIGS[endpoint] || RATE_LIMIT_CONFIGS.api;
}

/**
 * Determine endpoint type from request path
 */
export function getEndpointType(pathname: string): keyof typeof RATE_LIMIT_CONFIGS {
  if (pathname.includes('/api/auth/login')) return 'login';
  if (pathname.includes('/api/auth/reset')) return 'passwordReset';
  if (pathname.includes('/api/export')) return 'export';
  if (pathname.includes('/api/search')) return 'search';
  if (pathname.includes('/api/upload')) return 'upload';
  
  // Check for critical mutations
  if (
    pathname.includes('/wallet/adjust') ||
    pathname.includes('/user/ban') ||
    pathname.includes('/kyc/approve') ||
    pathname.includes('/dispute/resolve')
  ) {
    return 'criticalMutation';
  }

  // Check for general mutations (POST, PUT, DELETE, PATCH)
  return 'mutation';
}