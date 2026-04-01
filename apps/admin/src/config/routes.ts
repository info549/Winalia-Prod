/**
 * Centralized route configuration for the admin panel.
 *
 * - `admin`  — internal admin panel paths (used by Next.js router / Link)
 * - `web`    — corresponding web-app routes (for "View on site" links)
 * - `external` — third-party / social URLs
 */

// ── Admin internal routes ────────────────────────────────────────────

export const adminRoutes = {
  dashboard: '/',
  users: '/users',
  wallets: '/wallets',
  deposits: '/deposits',
  withdrawals: '/withdrawals',
  kyc: '/kyc',
  matches: '/matches',
  disputes: '/disputes',
  profits: '/profits',
  staff: '/staff',
  support: '/support',
  shop: '/shop',
  settings: '/settings',
  blog: '/blog',
  blogDashboard: '/blog/dashboard',
  blogReview: '/blog/review',
  blogAudit: '/blog/audit',
  blogMy: '/blog/my',
  blogNew: '/blog/new',
  blogEdit: (id: string) => `/blog/edit/${id}`,
  auth: '/auth',
} as const;

export type AdminRoute = (typeof adminRoutes)[keyof typeof adminRoutes];

// ── Web app routes (cross-reference) ─────────────────────────────────
// These map to apps/web/src/app/(app)/... pages.
// Used when the admin needs to link out to the public-facing web app.

const WEB_APP_BASE_URL = process.env.NEXT_PUBLIC_WEB_APP_URL ?? 'https://winalia.com';

export const webRoutes = {
  /** apps/web/src/app/(app)/profile/page.tsx */
  userProfile: (userId: string) => `${WEB_APP_BASE_URL}/profile/${userId}`,

  /** apps/web/src/app/(app)/cash-matches/page.tsx */
  matchDetail: (matchId: string) => `${WEB_APP_BASE_URL}/cash-matches/${matchId}`,

  /** apps/web/src/app/(app)/wallet/page.tsx */
  wallet: `${WEB_APP_BASE_URL}/wallet`,

  /** apps/web/src/app/(app)/shop/page.tsx */
  shop: `${WEB_APP_BASE_URL}/shop`,

  /** apps/web/src/app/(app)/ranked/page.tsx */
  ranked: `${WEB_APP_BASE_URL}/ranked`,

  /** apps/web/src/app/(app)/rankings/page.tsx */
  rankings: `${WEB_APP_BASE_URL}/rankings`,

  /** apps/web/src/app/(app)/teams/page.tsx */
  teams: `${WEB_APP_BASE_URL}/teams`,

  /** apps/web/src/app/(app)/premium/page.tsx */
  premium: `${WEB_APP_BASE_URL}/premium`,

  /** apps/web/src/app/(app)/dashboard/page.tsx */
  dashboard: `${WEB_APP_BASE_URL}/dashboard`,

  /** apps/web/src/app/(app)/watch/page.tsx */
  watch: `${WEB_APP_BASE_URL}/watch`,
} as const;

// ── External / social links ──────────────────────────────────────────

export const externalLinks = {
  facebook: 'https://www.facebook.com/PimjoHQ',
  twitter: 'https://x.com/PimjoHQ',
  linkedin: 'https://www.linkedin.com/company/pimjo',
  instagram: 'https://instagram.com/PimjoHQ',
} as const;

export type ExternalLinkKey = keyof typeof externalLinks;