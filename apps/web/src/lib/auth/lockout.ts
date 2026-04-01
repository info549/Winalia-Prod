// Account lockout tracking for failed login attempts
// Separate from rate limiter - tracks per account (email) vs per IP

type LockoutEntry = {
  failedAttempts: number
  firstFailedAttempt: number
  lockedUntil: number | null
  lastFailedAttempt: number
}

const lockoutStore = new Map<string, LockoutEntry>()

const LOCKOUT_CONFIG = {
  MAX_FAILED_ATTEMPTS: 5,
  LOCKOUT_DURATION_MS: 30 * 60 * 1000, // 30 minutes
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
}

export function recordFailedAttempt(identifier: string): { locked: boolean; remainingAttempts: number; lockoutMinutes?: number } {
  const now = Date.now()
  const entry = lockoutStore.get(identifier)
  
  if (!entry) {
    // First failed attempt
    lockoutStore.set(identifier, {
      failedAttempts: 1,
      firstFailedAttempt: now,
      lockedUntil: null,
      lastFailedAttempt: now,
    })
    return {
      locked: false,
      remainingAttempts: LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS - 1,
    }
  }
  
  // Reset if window expired
  if (now - entry.firstFailedAttempt > LOCKOUT_CONFIG.WINDOW_MS) {
    lockoutStore.set(identifier, {
      failedAttempts: 1,
      firstFailedAttempt: now,
      lockedUntil: null,
      lastFailedAttempt: now,
    })
    return {
      locked: false,
      remainingAttempts: LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS - 1,
    }
  }
  
  // Increment failed attempts
  entry.failedAttempts += 1
  entry.lastFailedAttempt = now
  
  // Check if should lock
  if (entry.failedAttempts >= LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS) {
    entry.lockedUntil = now + LOCKOUT_CONFIG.LOCKOUT_DURATION_MS
    return {
      locked: true,
      remainingAttempts: 0,
      lockoutMinutes: LOCKOUT_CONFIG.LOCKOUT_DURATION_MS / 60000,
    }
  }
  
  return {
    locked: false,
    remainingAttempts: LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS - entry.failedAttempts,
  }
}

export function recordSuccessfulAttempt(identifier: string): void {
  // Clear failed attempts on successful login
  lockoutStore.delete(identifier)
}

export function isAccountLocked(identifier: string): { locked: boolean; remainingMinutes?: number } {
  const now = Date.now()
  const entry = lockoutStore.get(identifier)
  
  if (!entry || !entry.lockedUntil) {
    return { locked: false }
  }
  
  if (now < entry.lockedUntil) {
    const remainingMs = entry.lockedUntil - now
    return {
      locked: true,
      remainingMinutes: Math.ceil(remainingMs / 60000),
    }
  }
  
  // Lock expired, clear it
  lockoutStore.delete(identifier)
  return { locked: false }
}

export function getLockoutStatus(identifier: string): { 
  locked: boolean
  failedAttempts: number
  remainingAttempts: number
  lockoutMinutes?: number
} {
  const now = Date.now()
  const entry = lockoutStore.get(identifier)
  
  if (!entry) {
    return {
      locked: false,
      failedAttempts: 0,
      remainingAttempts: LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS,
    }
  }
  
  // Check if window expired
  if (now - entry.firstFailedAttempt > LOCKOUT_CONFIG.WINDOW_MS && !entry.lockedUntil) {
    return {
      locked: false,
      failedAttempts: 0,
      remainingAttempts: LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS,
    }
  }
  
  // Check if still locked
  if (entry.lockedUntil && now < entry.lockedUntil) {
    return {
      locked: true,
      failedAttempts: entry.failedAttempts,
      remainingAttempts: 0,
      lockoutMinutes: Math.ceil((entry.lockedUntil - now) / 60000),
    }
  }
  
  return {
    locked: false,
    failedAttempts: entry.failedAttempts,
    remainingAttempts: Math.max(0, LOCKOUT_CONFIG.MAX_FAILED_ATTEMPTS - entry.failedAttempts),
  }
}

// Cleanup old entries every hour
setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of lockoutStore.entries()) {
    // Remove entries older than window + lockout
    if (now - entry.firstFailedAttempt > LOCKOUT_CONFIG.WINDOW_MS + LOCKOUT_CONFIG.LOCKOUT_DURATION_MS) {
      lockoutStore.delete(key)
    }
  }
}, 60 * 60 * 1000)
