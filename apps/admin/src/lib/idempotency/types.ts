/**
 * Idempotency key configuration
 */
export interface IdempotencyConfig {
  ttl: number; // Time-to-live in seconds (default: 24 hours)
  keyPrefix?: string; // Optional prefix for storage keys
}

/**
 * Cached idempotent response
 */
export interface IdempotentResponse<T = any> {
  data: T;
  status: number;
  headers?: Record<string, string>;
  timestamp: number;
}

/**
 * Idempotency storage interface
 */
export interface IdempotencyStorage {
  get(key: string): Promise<IdempotentResponse | null>;
  set(key: string, response: IdempotentResponse, ttl: number): Promise<void>;
  delete(key: string): Promise<void>;
}