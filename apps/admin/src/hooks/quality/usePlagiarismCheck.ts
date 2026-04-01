import { useState, useCallback } from 'react';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';

export interface PlagiarismMatch {
  /** Byte-offset start in the source text */
  start: number;
  /** Byte-offset end in the source text */
  end: number;
  /** The matched text fragment */
  text: string;
  /** Mock source URL */
  sourceUrl: string;
  /** Similarity percentage for this fragment */
  similarity: number;
}

export interface PlagiarismResult {
  /** Overall originality score 0-100 (100 = fully original) */
  score: number;
  /** Matched sections */
  matches: PlagiarismMatch[];
  /** Timestamp of the check */
  checkedAt: string;
}

/**
 * Stub plagiarism checker.
 * In production this would call an external API (e.g. Copyscape, Originality.ai).
 * For now it returns deterministic mock data derived from the content length.
 */
export function usePlagiarismCheck() {
  const [result, setResult] = useState<PlagiarismResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const check = useCallback(async (content: string) => {
    if (!content || content.length < 50) {
      setError('Content must be at least 50 characters to check.');
      return;
    }

    setLoading(true);
    setError(null);

    const res = await simulateApi({ delay: apiDefaults.mockDelay * 3 });
    if (!res.success) {
      setError('Plagiarism check failed. Please try again.');
      setLoading(false);
      return;
    }

    // Generate deterministic mock matches based on content
    const words = content.split(/\s+/);
    const matches: PlagiarismMatch[] = [];

    if (words.length > 40) {
      const seg1Start = content.indexOf(words[10]);
      const seg1Text = words.slice(10, 18).join(' ');
      matches.push({
        start: seg1Start,
        end: seg1Start + seg1Text.length,
        text: seg1Text,
        sourceUrl: 'https://example.com/article/similar-topic',
        similarity: 72,
      });
    }

    if (words.length > 80) {
      const seg2Start = content.indexOf(words[50]);
      const seg2Text = words.slice(50, 56).join(' ');
      matches.push({
        start: seg2Start,
        end: seg2Start + seg2Text.length,
        text: seg2Text,
        sourceUrl: 'https://blog.example.org/post/related-content',
        similarity: 58,
      });
    }

    // Score: fewer matches → higher originality
    const matchedChars = matches.reduce((s, m) => s + (m.end - m.start), 0);
    const score = Math.max(0, Math.min(100, Math.round(100 - (matchedChars / Math.max(content.length, 1)) * 100)));

    setResult({
      score,
      matches,
      checkedAt: new Date().toISOString(),
    });
    setLoading(false);
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, loading, error, check, reset };
}