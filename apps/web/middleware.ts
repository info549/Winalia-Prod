import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Do not add logic between createServerClient
  // and supabase.auth.getUser() — this refreshes the session
  const { data: { user } } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  // ─── Protected app routes ───────────────────────────────
  // Require authentication
  const protectedPaths = [
    '/dashboard',
    '/wallet',
    '/shop',
    '/ranked',
    '/winamatch',
    '/profile',
    '/teams',
    '/settings',
    '/watch',
    '/rankings',
    '/premium',
  ]

  const isProtected = protectedPaths.some(
    (p) => pathname === p || pathname.startsWith(p + '/')
  )

  if (isProtected && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('redirectUrl', pathname)
    return NextResponse.redirect(url)
  }

  // ─── Login page ─────────────────────────────────────────
  // Redirect authenticated users away from /login
  if (pathname === '/login' && user) {
    return NextResponse.redirect(
      new URL('/dashboard', request.url)
    )
  }

  // ─── Signup page ─────────────────────────────────────────
  // Allow authenticated users onto /signup
  // The signup page and dashboard handle onboarding state
  // DO NOT redirect here — it creates loops
  // signup/page.tsx handles: completed user → /dashboard
  // dashboard/page.tsx handles: incomplete user → /signup

  // ─── Auth callback routes ─────────────────────────────────
  // Always allow — these handle OAuth redirects
  // No guards needed here

  // ─── Return response ──────────────────────────────────────
  // IMPORTANT: Always return supabaseResponse to preserve
  // cookie updates from the session refresh above

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - Public image files
     * - API routes that don't need auth
     */
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.webp$).*)',
  ],
}
