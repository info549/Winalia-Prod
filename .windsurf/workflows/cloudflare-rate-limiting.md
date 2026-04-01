---
description: Cloudflare edge rate limiting setup guide
---

# Cloudflare Rate Limiting Setup

## Overview
This guide sets up rate limiting at the Cloudflare edge, before requests reach your server.

## Benefits
- **Edge-level protection:** Blocks abusive traffic before it hits your origin
- **Global distribution:** Rate limits work across all Cloudflare datacenters
- **KV persistence:** Rate limit state persists across requests
- **Zero server load:** Your server never sees blocked requests

## Setup Options

### Option 1: Cloudflare Pages (Recommended for Next.js)

1. **Create KV Namespace:**
   ```bash
   npx wrangler kv:namespace create "RATE_LIMIT_STORE"
   ```

2. **Add to wrangler.toml:**
   ```toml
   [[kv_namespaces]]
   binding = "RATE_LIMIT_STORE"
   id = "your-kv-namespace-id"
   ```

3. **Place middleware file:**
   Copy `functions/_middleware.ts` to your project's `/functions/` directory

4. **Set environment variables in Cloudflare Dashboard:**
   - `RATE_LIMIT_MAX` = 5
   - `RATE_LIMIT_WINDOW` = 900 (15 minutes)
   - `LOCKOUT_DURATION` = 1800 (30 minutes)

5. **Deploy:**
   ```bash
   npx wrangler pages deploy
   ```

### Option 2: Cloudflare Worker (For any setup)

1. **Create Worker in Cloudflare Dashboard**

2. **Copy worker code:**
   Use `cloudflare/rate-limit-worker.ts`

3. **Create KV Namespace and bind it**

4. **Set environment variables:**
   - `RATE_LIMIT_MAX` = 5
   - `RATE_LIMIT_WINDOW` = 900
   - `LOCKOUT_DURATION` = 1800

5. **Configure routes:**
   Add route patterns for auth endpoints:
   - `*.yourdomain.com/login`
   - `*.yourdomain.com/api/auth/*`
   - `*.yourdomain.com/forgot-password`

## How It Works

```
User Request → Cloudflare Edge → Rate Limit Check → [Block if exceeded] → Your Server
                                    ↓
                              Store in KV (persistent)
```

## Rate Limit Behavior

- **5 attempts per 15 minutes** per IP per endpoint
- **30-minute lockout** after exceeding limit
- **Auto-reset** after successful login
- **HTTP 429** returned with `Retry-After` header when blocked

## Testing

```bash
# Should succeed first 5 times
curl -X POST https://yourdomain.com/login -d "email=test@test.com&password=wrong"

# 6th attempt should return 429 Too Many Requests
curl -X POST https://yourdomain.com/login -d "email=test@test.com&password=wrong"
# Response: {"error": "Too many requests. Account locked for 30 minutes."}
```

## Monitoring

Check rate limit hits in Cloudflare Analytics:
- Dashboard → Analytics → Security → Rate Limiting

## Removing In-Memory Rate Limiter

Once Cloudflare rate limiting is active, you can simplify your code:

**Remove from `lib/auth/rateLimiter.ts` and `lib/auth/lockout.ts`:**
- These are now handled at the edge

**Simplify `login/actions.ts`:**
- Remove rate limiting imports
- Keep basic logging

## Alternative: Cloudflare Rate Limiting Rules (Paid Plan)

If you have Cloudflare Pro/Business:
1. Dashboard → Security → WAF → Rate limiting rules
2. Create rule:
   - **Match:** `(http.request.uri.path contains "/login") or (http.request.uri.path contains "/api/auth")`
   - **Threshold:** 5 requests per 60 seconds
   - **Action:** Block for 30 minutes

No code required for this approach.
