import { useMemo } from 'react';

export interface HeadlineResult {
  /** Overall headline score 0-100 */
  score: number;
  color: 'success' | 'warning' | 'error';
  /** Breakdown */
  wordCount: number;
  charCount: number;
  powerWordCount: number;
  powerWordsFound: string[];
  sentiment: 'positive' | 'negative' | 'neutral';
  tips: string[];
}

// ── Word lists ──────────────────────────────────────────────────────

const POWER_WORDS = new Set([
  'ultimate', 'essential', 'proven', 'powerful', 'incredible', 'exclusive',
  'secret', 'amazing', 'free', 'new', 'best', 'top', 'easy', 'simple',
  'complete', 'definitive', 'critical', 'massive', 'epic', 'brilliant',
  'stunning', 'breakthrough', 'revolutionary', 'guaranteed', 'instant',
  'surprising', 'remarkable', 'extraordinary', 'unbelievable', 'insider',
  'hack', 'boost', 'supercharge', 'transform', 'dominate', 'master',
  'winning', 'guide', 'strategies', 'tips', 'tricks', 'mistakes',
]);

const POSITIVE_WORDS = new Set([
  'best', 'great', 'amazing', 'awesome', 'love', 'perfect', 'brilliant',
  'excellent', 'wonderful', 'fantastic', 'incredible', 'outstanding',
  'win', 'winning', 'success', 'boost', 'improve', 'grow', 'gain',
]);

const NEGATIVE_WORDS = new Set([
  'worst', 'bad', 'terrible', 'awful', 'never', 'stop', 'avoid',
  'mistake', 'mistakes', 'fail', 'failing', 'wrong', 'danger',
  'warning', 'risk', 'lose', 'losing', 'kill', 'dead', 'toxic',
]);

// ── Hook ─────────────────────────────────────────────────────────────

/**
 * Evaluates a headline for power words, length, and sentiment.
 * Returns tips for improvement.
 */
export function useHeadlineAnalyzer(title: string): HeadlineResult | null {
  return useMemo(() => {
    if (!title || title.trim().length < 3) return null;

    const trimmed = title.trim();
    const charCount = trimmed.length;
    const words = trimmed.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const lowerWords = words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ''));

    // Power words
    const powerWordsFound = lowerWords.filter((w) => POWER_WORDS.has(w));
    const powerWordCount = powerWordsFound.length;

    // Sentiment
    const posCount = lowerWords.filter((w) => POSITIVE_WORDS.has(w)).length;
    const negCount = lowerWords.filter((w) => NEGATIVE_WORDS.has(w)).length;
    const sentiment: HeadlineResult['sentiment'] =
      posCount > negCount ? 'positive' : negCount > posCount ? 'negative' : 'neutral';

    // Scoring (each factor contributes points)
    let score = 50; // baseline

    // Word count: ideal 6-12
    if (wordCount >= 6 && wordCount <= 12) score += 15;
    else if (wordCount >= 4 && wordCount <= 15) score += 8;
    else score -= 5;

    // Char count: ideal 50-70
    if (charCount >= 50 && charCount <= 70) score += 15;
    else if (charCount >= 30 && charCount <= 80) score += 8;
    else score -= 5;

    // Power words
    if (powerWordCount >= 2) score += 15;
    else if (powerWordCount === 1) score += 10;

    // Sentiment (emotional headlines perform better)
    if (sentiment !== 'neutral') score += 5;

    // Number in headline
    if (/\d/.test(trimmed)) score += 5;

    // Question or how-to
    if (/^(how|why|what|when|where|who|which)\b/i.test(trimmed) || trimmed.endsWith('?')) score += 5;

    score = Math.max(0, Math.min(100, score));

    // Tips
    const tips: string[] = [];

    if (wordCount < 6) tips.push('Headline is too short — aim for 6-12 words.');
    if (wordCount > 12) tips.push('Headline is long — consider trimming to 6-12 words.');
    if (charCount < 30) tips.push('Very short headline — may lack context in search results.');
    if (charCount > 80) tips.push('Headline may be truncated in search results (>80 chars).');
    if (powerWordCount === 0) tips.push('Add a power word (e.g., "Ultimate", "Proven", "Essential") to boost engagement.');
    if (sentiment === 'neutral') tips.push('Add emotional words to increase click-through rate.');
    if (!/\d/.test(trimmed)) tips.push('Consider adding a number (e.g., "7 Tips…") — numbered headlines get more clicks.');
    if (score >= 80) tips.push('Strong headline! It has good length, power words, and emotional appeal.');

    const color: HeadlineResult['color'] = score >= 70 ? 'success' : score >= 45 ? 'warning' : 'error';

    return {
      score,
      color,
      wordCount,
      charCount,
      powerWordCount,
      powerWordsFound: [...new Set(powerWordsFound)],
      sentiment,
      tips,
    };
  }, [title]);
}