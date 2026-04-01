// Simple in-memory rate limiter for auth endpoints
// In production, use Redis or similar for distributed rate limiting

type RateLimitEntry = {
  attempts: number
  firstAttempt: number
  lockedUntil: number | null
}

const rateLimitStore = new Map<string, RateLimitEntry>()

const RATE_LIMIT = {
  // 5 attempts per 15 minutes
  MAX_ATTEMPTS: 5,
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  LOCKOUT_MS: 30 * 60 * 1000, // 30 minutes lockout after max attempts
}

export function checkRateLimit(identifier: string): { allowed: boolean; remaining: number; resetTime: number; lockout?: boolean } {
  const now = Date.now()
  const entry = rateLimitStore.get(identifier)
  
  if (!entry) {
    // First attempt
    rateLimitStore.set(identifier, {
      attempts: 1,
      firstAttempt: now,
      lockedUntil: null,
    })
    return {
      allowed: true,
      remaining: RATE_LIMIT.MAX_ATTEMPTS - 1,
      resetTime: now + RATE_LIMIT.WINDOW_MS,
    }
  }
  
  // Check if locked out
  if (entry.lockedUntil && now < entry.lockedUntil) {
    return {
      allowed: false,
      remaining: 0,
      resetTime: entry.lockedUntil,
      lockout: true,
    }
  }
  
  // Check if window expired, reset counter
  if (now - entry.firstAttempt > RATE_LIMIT.WINDOW_MS) {
    rateLimitStore.set(identifier, {
      attempts: 1,
      firstAttempt: now,
      lockedUntil: null,
    })
    return {
      allowed: true,
      remaining: RATE_LIMIT.MAX_ATTEMPTS - 1,
      resetTime: now + RATE_LIMIT.WINDOW_MS,
    }
  }
  
  // Increment attempts
  entry.attempts += 1
  
  // Check if max attempts reached
  if (entry.attempts >= RATE_LIMIT.MAX_ATTEMPTS) {
    entry.lockedUntil = now + RATE_LIMIT.LOCKOUT_MS
    return {
      allowed: false,
      remaining: 0,
      resetTime: entry.lockedUntil,
      lockout: true,
    }
  }
  
  return {
    allowed: true,
    remaining: RATE_LIMIT.MAX_ATTEMPTS - entry.attempts,
    resetTime: entry.firstAttempt + RATE_LIMIT.WINDOW_MS,
  }
}

export function resetRateLimit(identifier: string): void {
  rateLimitStore.delete(identifier)
}

// Get rate limit status without incrementing
export function getRateLimitStatus(identifier: string): { locked: boolean; remaining: number; resetTime: number | null } {
  const now = Date.now()
  const entry = rateLimitStore.get(identifier)
  
  if (!entry) {
    return { locked: false, remaining: RATE_LIMIT.MAX_ATTEMPTS, resetTime: null }
  }
  
  if (entry.lockedUntil && now < entry.lockedUntil) {
    return { locked: true, remaining: 0, resetTime: entry.lockedUntil }
  }
  
  if (now - entry.firstAttempt > RATE_LIMIT.WINDOW_MS) {
    return { locked: false, remaining: RATE_LIMIT.MAX_ATTEMPTS, resetTime: null }
  }
  
  return {
    locked: false,
    remaining: Math.max(0, RATE_LIMIT.MAX_ATTEMPTS - entry.attempts),
    resetTime: entry.firstAttempt + RATE_LIMIT.WINDOW_MS,
  }
}

// Cleanup old entries every hour
setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of rateLimitStore.entries()) {
    // Remove entries older than window + lockout
    if (now - entry.firstAttempt > RATE_LIMIT.WINDOW_MS + RATE_LIMIT.LOCKOUT_MS) {
      rateLimitStore.delete(key)
    }
  }
}, 60 * 60 * 1000) // Every hour
