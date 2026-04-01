/**
 * SEO validation helpers for blog articles.
 */

// ── Constants ────────────────────────────────────────────────────────

export const SEO_LIMITS = {
  metaTitle: { min: 10, max: 60 },
  metaDescription: { min: 50, max: 160 },
  slug: { max: 100 },
  keywords: { max: 10 },
  canonicalUrl: { max: 500 },
} as const;

/** Slug must be lowercase alphanumeric with hyphens, no leading/trailing hyphens. */
export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const SITE_DOMAIN = 'winalia.com';
export const SITE_BASE_URL = `https://${SITE_DOMAIN}/blog`;

// ── Validation types ─────────────────────────────────────────────────

export interface SeoFieldError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

// ── Slug helpers ─────────────────────────────────────────────────────

/** Generate a URL-safe slug from a title string. */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')   // remove non-word chars except spaces/hyphens
    .replace(/[\s_]+/g, '-')    // spaces/underscores → hyphens
    .replace(/-+/g, '-')        // collapse multiple hyphens
    .replace(/^-+|-+$/g, '');   // trim leading/trailing hyphens
}

/** Validate a slug string. */
export function validateSlug(slug: string): SeoFieldError | null {
  if (!slug) return { field: 'slug', message: 'Slug is required.', severity: 'error' };
  if (slug.length > SEO_LIMITS.slug.max) return { field: 'slug', message: `Slug must be ≤${SEO_LIMITS.slug.max} characters.`, severity: 'error' };
  if (!SLUG_REGEX.test(slug)) return { field: 'slug', message: 'Slug must be lowercase letters, numbers, and hyphens only.', severity: 'error' };
  return null;
}

// ── Meta validation ──────────────────────────────────────────────────

export function validateMetaTitle(value: string): SeoFieldError | null {
  if (!value) return null; // optional until publish
  if (value.length < SEO_LIMITS.metaTitle.min) return { field: 'metaTitle', message: `Meta title should be ≥${SEO_LIMITS.metaTitle.min} characters.`, severity: 'warning' };
  if (value.length > SEO_LIMITS.metaTitle.max) return { field: 'metaTitle', message: `Meta title must be ≤${SEO_LIMITS.metaTitle.max} characters.`, severity: 'error' };
  return null;
}

export function validateMetaDescription(value: string): SeoFieldError | null {
  if (!value) return null;
  if (value.length < SEO_LIMITS.metaDescription.min) return { field: 'metaDescription', message: `Meta description should be ≥${SEO_LIMITS.metaDescription.min} characters.`, severity: 'warning' };
  if (value.length > SEO_LIMITS.metaDescription.max) return { field: 'metaDescription', message: `Meta description must be ≤${SEO_LIMITS.metaDescription.max} characters.`, severity: 'error' };
  return null;
}

export function validateCanonicalUrl(value: string): SeoFieldError | null {
  if (!value) return null;
  try {
    new URL(value);
  } catch {
    return { field: 'canonicalUrl', message: 'Canonical URL must be a valid URL.', severity: 'error' };
  }
  return null;
}

/** Full validation for publish readiness. */
export function validateSeoForPublish(seo: {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  ogImageUrl: string;
}): SeoFieldError[] {
  const errors: SeoFieldError[] = [];
  const slugErr = validateSlug(seo.slug);
  if (slugErr) errors.push(slugErr);
  if (!seo.metaTitle) errors.push({ field: 'metaTitle', message: 'Meta title is required for publishing.', severity: 'error' });
  else { const e = validateMetaTitle(seo.metaTitle); if (e) errors.push(e); }
  if (!seo.metaDescription) errors.push({ field: 'metaDescription', message: 'Meta description is required for publishing.', severity: 'error' });
  else { const e = validateMetaDescription(seo.metaDescription); if (e) errors.push(e); }
  if (!seo.ogImageUrl) errors.push({ field: 'ogImageUrl', message: 'OG image is required for publishing.', severity: 'error' });
  return errors;
}

/** Build canonical URL from slug. */
export function buildCanonicalUrl(slug: string): string {
  if (!slug) return '';
  return `${SITE_BASE_URL}/${slug}`;
}