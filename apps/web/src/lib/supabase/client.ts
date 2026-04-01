import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    }
  )
}

// Helper to check and refresh session manually if needed
export async function refreshSessionIfNeeded() {
  const supabase = createClient()
  const { data: { session }, error } = await supabase.auth.getSession()
  
  if (error || !session) {
    return { session: null, error }
  }
  
  // Check if token expires in less than 5 minutes
  const expiresAt = session.expires_at
  const now = Math.floor(Date.now() / 1000)
  const fiveMinutes = 5 * 60
  
  if (expiresAt && expiresAt - now < fiveMinutes) {
    // Token expiring soon, refresh it
    const { data: { session: newSession }, error: refreshError } = await supabase.auth.refreshSession()
    if (refreshError) {
      console.error('[SessionRefresh] Failed to refresh:', refreshError)
      return { session: null, error: refreshError }
    }
    return { session: newSession, error: null }
  }
  
  return { session, error: null }
}
