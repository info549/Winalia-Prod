import { useMemo } from 'react';

export interface SeoCheckItem {
  id: string;
  label: string;
  passed: boolean;
  tip: string;
}

export interface SeoResult {
  /** Overall SEO score 0-100 */
  score: number;
  color: 'success' | 'warning' | 'error';
  checks: SeoCheckItem[];
}

/**
 * Simple heuristic SEO scorer.
 * Evaluates: keyword presence in title/content, meta description length,
 * heading structure, content length, image alt text hints, internal links.
 */
export function useSeoScore(opts: {
  title: string;
  content: string;
  excerpt: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  tags?: string[];
}): SeoResult | null {
  const { title, content, excerpt, metaTitle, metaDescription, keywords = [], tags = [] } = opts;

  return useMemo(() => {
    if (!title && !content) return null;

    const plain = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = plain.split(/\s+/).filter(Boolean).length;
    const allKeywords = [...keywords, ...tags].map((k) => k.toLowerCase());
    const titleLower = title.toLowerCase();
    const contentLower = plain.toLowerCase();

    const checks: SeoCheckItem[] = [];

    // 1. Title length
    const titleLen = (metaTitle || title).length;
    checks.push({
      id: 'title_length',
      label: `Title length (${titleLen} chars)`,
      passed: titleLen >= 30 && titleLen <= 70,
      tip: titleLen < 30
        ? 'Title is too short — aim for 30-70 characters.'
        : titleLen > 70
          ? 'Title is too long — search engines may truncate it.'
          : 'Title length is optimal.',
    });

    // 2. Meta description length
    const metaLen = (metaDescription || excerpt).length;
    checks.push({
      id: 'meta_length',
      label: `Meta description (${metaLen} chars)`,
      passed: metaLen >= 120 && metaLen <= 160,
      tip: metaLen < 120
        ? 'Meta description is too short — aim for 120-160 characters.'
        : metaLen > 160
          ? 'Meta description is too long — it may be truncated in search results.'
          : 'Meta description length is optimal.',
    });

    // 3. Keyword in title
    const kwInTitle = allKeywords.length === 0 || allKeywords.some((k) => titleLower.includes(k));
    checks.push({
      id: 'keyword_title',
      label: 'Focus keyword in title',
      passed: kwInTitle,
      tip: kwInTitle
        ? 'Focus keyword appears in the title.'
        : 'Include your focus keyword in the title for better ranking.',
    });

    // 4. Keyword in content
    const kwInContent = allKeywords.length === 0 || allKeywords.some((k) => contentLower.includes(k));
    checks.push({
      id: 'keyword_content',
      label: 'Focus keyword in content',
      passed: kwInContent,
      tip: kwInContent
        ? 'Focus keyword appears in the content body.'
        : 'Mention your focus keyword naturally in the article body.',
    });

    // 5. Keyword density (1-3% is ideal)
    let density = 0;
    if (allKeywords.length > 0 && wordCount > 0) {
      const primaryKw = allKeywords[0];
      const kwRegex = new RegExp(`\\b${primaryKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const kwCount = (plain.match(kwRegex) || []).length;
      density = (kwCount / wordCount) * 100;
    }
    checks.push({
      id: 'keyword_density',
      label: `Keyword density (${density.toFixed(1)}%)`,
      passed: allKeywords.length === 0 || (density >= 0.5 && density <= 3),
      tip: density < 0.5
        ? 'Keyword density is low — use your focus keyword more often.'
        : density > 3
          ? 'Keyword density is too high — reduce to avoid keyword stuffing.'
          : 'Keyword density is in the ideal range.',
    });

    // 6. Content length
    checks.push({
      id: 'content_length',
      label: `Content length (${wordCount} words)`,
      passed: wordCount >= 300,
      tip: wordCount < 300
        ? 'Article is short — aim for at least 300 words for better SEO.'
        : 'Content length is sufficient.',
    });

    // 7. Headings present (look for markdown-style or HTML headings)
    const hasHeadings = /#{2,}|<h[2-6]/i.test(content);
    checks.push({
      id: 'headings',
      label: 'Subheadings used',
      passed: hasHeadings,
      tip: hasHeadings
        ? 'Article uses subheadings for structure.'
        : 'Add H2/H3 subheadings to improve readability and SEO.',
    });

    // 8. Internal links hint
    const hasLinks = /\[.*?\]\(.*?\)|<a\s/i.test(content);
    checks.push({
      id: 'internal_links',
      label: 'Contains links',
      passed: hasLinks,
      tip: hasLinks
        ? 'Article contains links — good for engagement.'
        : 'Consider adding internal or external links to related content.',
    });

    // Score
    const passedCount = checks.filter((c) => c.passed).length;
    const score = Math.round((passedCount / checks.length) * 100);
    const color: SeoResult['color'] = score >= 70 ? 'success' : score >= 40 ? 'warning' : 'error';

    return { score, color, checks };
  }, [title, content, excerpt, metaTitle, metaDescription, keywords, tags]);
}