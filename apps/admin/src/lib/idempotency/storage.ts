import { Redis } from '@upstash/redis';
import type { IdempotentResponse, IdempotencyStorage } from './types';

/**
 * Redis-based idempotency storage
 */
class RedisIdempotencyStorage implements IdempotencyStorage {
  private redis: Redis | null = null;

  constructor() {
    if (process.env.UPSTASH_REDIS_URL && process.env.UPSTASH_REDIS_TOKEN) {
      this.redis = new Redis({
        url: process.env.UPSTASH_REDIS_URL,
        token: process.env.UPSTASH_REDIS_TOKEN,
      });
    }
  }

  async get(key: string): Promise<IdempotentResponse | null> {
    if (!this.redis) {
      return inMemoryStorage.get(key);
    }

    try {
      const data = await this.redis.get<IdempotentResponse>(key);
      return data;
    } catch (error) {
      console.error('[Idempotency] Redis get error:', error);
      return inMemoryStorage.get(key);
    }
  }

  async set(key: string, response: IdempotentResponse, ttl: number): Promise<void> {
    if (!this.redis) {
      return inMemoryStorage.set(key, response, ttl);
    }

    try {
      await this.redis.setex(key, ttl, response);
    } catch (error) {
      console.error('[Idempotency] Redis set error:', error);
      return inMemoryStorage.set(key, response, ttl);
    }
  }

  async delete(key: string): Promise<void> {
    if (!this.redis) {
      return inMemoryStorage.delete(key);
    }

    try {
      await this.redis.del(key);
    } catch (error) {
      console.error('[Idempotency] Redis delete error:', error);
    }
  }
}

/**
 * In-memory fallback storage
 */
class InMemoryIdempotencyStorage implements IdempotencyStorage {
  private store = new Map<string, { response: IdempotentResponse; expiresAt: number }>();

  async get(key: string): Promise<IdempotentResponse | null> {
    const entry = this.store.get(key);
    
    if (!entry) return null;
    
    // Check if expired
    if (entry.expiresAt < Date.now()) {
      this.store.delete(key);
      return null;
    }
    
    return entry.response;
  }

  async set(key: string, response: IdempotentResponse, ttl: number): Promise<void> {
    const expiresAt = Date.now() + (ttl * 1000);
    this.store.set(key, { response, expiresAt });
  }

  async delete(key: string): Promise<void> {
    this.store.delete(key);
  }

  // Clean up expired entries periodically
  cleanup() {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (entry.expiresAt < now) {
        this.store.delete(key);
      }
    }
  }
}

// Create singleton instances
const inMemoryStorage = new InMemoryIdempotencyStorage();
export const idempotencyStorage = new RedisIdempotencyStorage();

// Clean up in-memory storage every 5 minutes
setInterval(() => {
  inMemoryStorage.cleanup();
}, 300000);