---
description: How to implement user context attachment in the application
---

# User Context Implementation Guide

## Overview
This guide covers how user context is attached to requests and used throughout the application.

## Server Actions (Recommended)

Use server actions with `createClient()` from `@/lib/supabase/server`:

```typescript
'use server';

import { createClient } from '@/lib/supabase/server';

export async function myAction(formData: FormData) {
  const supabase = await createClient();
  
  // Get user from session
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { error: 'Not authenticated' };
  }
  
  // Use user.id for database operations
  const { data, error } = await supabase
    .from('my_table')
    .insert({ 
      user_id: user.id,  // Always use from getUser(), never from client
      ...formData 
    });
    
  return { success: true };
}
```

## API Routes

Use for external API calls or when you need more control:

```typescript
import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  
  // User context available: user.id, user.email, etc.
  return NextResponse.json({ user_id: user.id });
}
```

## Client Components

For client-side user context:

```typescript
'use client';

import { createClient } from '@/lib/supabase/client';

export function MyComponent() {
  const supabase = createClient();
  
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      // Use user context
    };
    getUser();
  }, []);
}
```

## RLS Policies (Database Level)

Always enforce at database level:

```sql
-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);
```

## Best Practices

1. **Never trust client-sent user_id** - Always verify via `getUser()`
2. **Use RLS policies** - Enforce at database level as backup
3. **Log user context** - Include user_id in logs for debugging
4. **IP and User-Agent** - Capture for security audit trails

## Example: Logging with User Context

```typescript
const headersList = await headers();
const ip = headersList.get('x-forwarded-for') ?? '127.0.0.1';
const userAgent = headersList.get('user-agent') ?? 'unknown';

console.log(`[Action] User ${user.id} from IP: ${ip}`, {
  user_id: user.id,
  email: user.email,
  ip,
  userAgent,
  timestamp: new Date().toISOString(),
});
```
