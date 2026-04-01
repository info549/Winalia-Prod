/**
 * Helper utility to create Supabase client with proper cookieStore handling
 * for server-side functions
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

/**
 * Creates a Supabase client with proper cookieStore for server-side functions
 * This is the standard way to create clients in server actions and API routes
 */
export async function createServerClient() {
  const cookieStore = await cookies();
  return createClient(cookieStore);
}
