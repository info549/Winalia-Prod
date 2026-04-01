import { Redis } from '@upstash/redis';

/**
 * Distributed rate limiter using Upstash Redis
 * Works across multiple Vercel Edge instances
 */

// Initialize Redis client (lazy initialization)
let redis: Redis | null = null;

function getRedisClient(): Redis | null {
  if (!process.env.UPSTASH_REDIS_URL || !process.env.UPSTASH_REDIS_TOKEN) {
    console.warn('[Rate Limit] Redis not configured, falling back to in-memory');
    return null;
  }

  if (!redis) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_URL,
      token: process.env.UPSTASH_REDIS_TOKEN,
    });
  }

  return redis;
}

/**
 * Rate limit configuration
 */
export interface RateLimitConfig {
  limit: number;      // Maximum number of requests
  window: number;     // Time window in seconds
  keyPrefix?: string; // Optional prefix for Redis keys
}

/**
 * Rate limit result
 */
export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number; // Unix timestamp when the limit resets
  retryAfter?: number; // Seconds until retry (if not allowed)
}

/**
 * Check rate limit using Redis
 */
export async function checkDistributedRateLimit(
  identifier: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const client = getRedisClient();
  
  // Fallback to in-memory if Redis not available
  if (!client) {
    return checkInMemoryRateLimit(identifier, config);
  }

  try {
    const key = `${config.keyPrefix || 'ratelimit'}:${identifier}`;
    const now = Date.now();
    const windowMs = config.window * 1000;

    // Increment counter
    const count = await client.incr(key);

    // Set expiry on first request
    if (count === 1) {
      await client.expire(key, config.window);
    }

    // Get TTL to calculate reset time
    const ttl = await client.ttl(key);
    const resetAt = now + (ttl * 1000);

    const allowed = count <= config.limit;
    const remaining = Math.max(0, config.limit - count);
    const retryAfter = allowed ? undefined : ttl;

    return {
      allowed,
      remaining,
      resetAt,
      retryAfter,
    };
  } catch (error) {
    console.error('[Rate Limit] Redis error, falling back to in-memory:', error);
    return checkInMemoryRateLimit(identifier, config);
  }
}

/**
 * In-memory fallback rate limiter
 */
const inMemoryStore = new Map<string, { count: number; resetAt: number }>();

function checkInMemoryRateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const key = `${config.keyPrefix || 'ratelimit'}:${identifier}`;
  const now = Date.now();
  const windowMs = config.window * 1000;

  const existing = inMemoryStore.get(key);

  // Reset if window expired
  if (!existing || existing.resetAt < now) {
    const resetAt = now + windowMs;
    inMemoryStore.set(key, { count: 1, resetAt });
    
    return {
      allowed: true,
      remaining: config.limit - 1,
      resetAt,
    };
  }

  // Increment count
  existing.count++;
  const allowed = existing.count <= config.limit;
  const remaining = Math.max(0, config.limit - existing.count);
  const retryAfter = allowed ? undefined : Math.ceil((existing.resetAt - now) / 1000);

  return {
    allowed,
    remaining,
    resetAt: existing.resetAt,
    retryAfter,
  };
}

/**
 * Reset rate limit for a specific identifier
 */
export async function resetRateLimit(
  identifier: string,
  keyPrefix?: string
): Promise<void> {
  const client = getRedisClient();
  const key = `${keyPrefix || 'ratelimit'}:${identifier}`;

  if (client) {
    try {
      await client.del(key);
    } catch (error) {
      console.error('[Rate Limit] Failed to reset:', error);
    }
  }

  // Also clear from in-memory store
  inMemoryStore.delete(key);
}

/**
 * Clean up expired entries from in-memory store
 */
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of inMemoryStore.entries()) {
    if (value.resetAt < now) {
      inMemoryStore.delete(key);
    }
  }
}, 60000); // Clean up every minute