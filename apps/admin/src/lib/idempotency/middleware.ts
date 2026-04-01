import { NextRequest, NextResponse } from 'next/server';
import { idempotencyStorage } from './storage';
import type { IdempotentResponse } from './types';

/**
 * Default TTL for idempotency keys (24 hours)
 */
const DEFAULT_TTL = 86400;

/**
 * Higher-order function to wrap API routes with idempotency handling
 * Prevents duplicate mutations by caching responses
 */
export function withIdempotency(
  handler: (req: NextRequest) => Promise<NextResponse>,
  config: {
    ttl?: number;
    keyPrefix?: string;
  } = {}
) {
  return async (req: NextRequest) => {
    // Only apply idempotency to state-changing methods
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      return handler(req);
    }

    // Get idempotency key from header
    const idempotencyKey = req.headers.get('Idempotency-Key');
    
    if (!idempotencyKey) {
      // No idempotency key provided, process normally
      return handler(req);
    }

    const key = `${config.keyPrefix || 'idempotency'}:${idempotencyKey}`;
    const ttl = config.ttl || DEFAULT_TTL;

    // Check if we have a cached response
    const cached = await idempotencyStorage.get(key);
    
    if (cached) {
      // Return cached response
      console.log('[Idempotency] Returning cached response for key:', idempotencyKey);
      
      const response = NextResponse.json(cached.data, {
        status: cached.status,
      });

      // Add headers to indicate this is a cached response
      response.headers.set('X-Idempotency-Cached', 'true');
      response.headers.set('X-Idempotency-Key', idempotencyKey);
      
      if (cached.headers) {
        Object.entries(cached.headers).forEach(([key, value]) => {
          response.headers.set(key, value);
        });
      }

      return response;
    }

    // Process the request
    const response = await handler(req);

    // Cache the response if successful (2xx status)
    if (response.status >= 200 && response.status < 300) {
      try {
        const clonedResponse = response.clone();
        const data = await clonedResponse.json();

        const cachedResponse: IdempotentResponse = {
          data,
          status: response.status,
          headers: Object.fromEntries(response.headers.entries()),
          timestamp: Date.now(),
        };

        await idempotencyStorage.set(key, cachedResponse, ttl);
        
        // Add header to indicate this response was cached
        response.headers.set('X-Idempotency-Key', idempotencyKey);
        response.headers.set('X-Idempotency-Cached', 'false');
      } catch (error) {
        console.error('[Idempotency] Failed to cache response:', error);
      }
    }

    return response;
  };
}

/**
 * Generate a unique idempotency key
 */
export function generateIdempotencyKey(): string {
  return crypto.randomUUID();
}