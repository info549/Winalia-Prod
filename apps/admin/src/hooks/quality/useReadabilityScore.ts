import { useMemo } from 'react';

export interface ReadabilityResult {
  /** Flesch-Kincaid Reading Ease score (0-100, higher = easier) */
  score: number;
  /** Grade level label */
  grade: string;
  /** Colour key for the gauge */
  color: 'success' | 'warning' | 'error';
  /** Actionable suggestions */
  suggestions: string[];
  /** Raw stats */
  stats: {
    words: number;
    sentences: number;
    syllables: number;
    avgWordsPerSentence: number;
    avgSyllablesPerWord: number;
  };
}

// ── Syllable counter (simple English heuristic) ─────────────────────

function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length <= 3) return 1;

  let count = 0;
  const vowels = 'aeiouy';
  let prevVowel = false;

  for (let i = 0; i < w.length; i++) {
    const isVowel = vowels.includes(w[i]);
    if (isVowel && !prevVowel) count++;
    prevVowel = isVowel;
  }

  // Silent-e
  if (w.endsWith('e') && count > 1) count--;
  // -le ending
  if (w.endsWith('le') && w.length > 2 && !vowels.includes(w[w.length - 3])) count++;

  return Math.max(1, count);
}

// ── Grade label ─────────────────────────────────────────────────────

function gradeLabel(score: number): string {
  if (score >= 90) return '5th grade — Very Easy';
  if (score >= 80) return '6th grade — Easy';
  if (score >= 70) return '7th grade — Fairly Easy';
  if (score >= 60) return '8th–9th grade — Standard';
  if (score >= 50) return '10th–12th grade — Fairly Difficult';
  if (score >= 30) return 'College — Difficult';
  return 'College Graduate — Very Difficult';
}

function scoreColor(score: number): 'success' | 'warning' | 'error' {
  if (score >= 60) return 'success';
  if (score >= 40) return 'warning';
  return 'error';
}

// ── Suggestions ─────────────────────────────────────────────────────

function buildSuggestions(
  avgWords: number,
  avgSyll: number,
  score: number,
  wordCount: number,
): string[] {
  const tips: string[] = [];

  if (avgWords > 20)
    tips.push('Shorten sentences — aim for 15-20 words per sentence.');
  if (avgSyll > 1.7)
    tips.push('Use simpler words — reduce multi-syllable vocabulary.');
  if (score < 50)
    tips.push('Consider breaking complex paragraphs into bullet points.');
  if (wordCount < 100)
    tips.push('Article is very short — add more content for a reliable score.');
  if (score >= 80)
    tips.push('Great readability! Your content is accessible to a wide audience.');

  return tips;
}

// ── Hook ─────────────────────────────────────────────────────────────

/**
 * Computes a Flesch-Kincaid Reading Ease score entirely client-side.
 * Re-computes whenever `content` changes (memoised).
 */
export function useReadabilityScore(content: string): ReadabilityResult | null {
  return useMemo(() => {
    if (!content || content.trim().length < 30) return null;

    const text = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const words = text.split(/\s+/).filter(Boolean);
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);

    const wordCount = words.length;
    const sentenceCount = Math.max(1, sentences.length);
    const syllableCount = words.reduce((sum, w) => sum + countSyllables(w), 0);

    const avgWordsPerSentence = wordCount / sentenceCount;
    const avgSyllablesPerWord = syllableCount / Math.max(1, wordCount);

    // Flesch Reading Ease = 206.835 − 1.015 × ASL − 84.6 × ASW
    const raw = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;
    const score = Math.max(0, Math.min(100, Math.round(raw)));

    return {
      score,
      grade: gradeLabel(score),
      color: scoreColor(score),
      suggestions: buildSuggestions(avgWordsPerSentence, avgSyllablesPerWord, score, wordCount),
      stats: {
        words: wordCount,
        sentences: sentenceCount,
        syllables: syllableCount,
        avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
        avgSyllablesPerWord: Math.round(avgSyllablesPerWord * 100) / 100,
      },
    };
  }, [content]);
}