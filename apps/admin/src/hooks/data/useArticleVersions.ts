import { useState, useCallback, useMemo } from 'react';
import { getArticleVersions } from '@/lib/data';
import type { ArticleVersion, ArticleVersionMeta } from '@/types';

// ── Diff types ───────────────────────────────────────────────────────

export type DiffLineType = 'added' | 'removed' | 'unchanged';

export interface DiffLine {
  type: DiffLineType;
  text: string;
  lineNumber: { old?: number; new?: number };
}

// ── Simple line-based diff ───────────────────────────────────────────

/**
 * Produces a line-based diff between two strings.
 * Uses a basic LCS (longest common subsequence) approach.
 */
function computeDiff(oldText: string, newText: string): DiffLine[] {
  const oldLines = oldText.split('\n');
  const newLines = newText.split('\n');

  // Build LCS table
  const m = oldLines.length;
  const n = newLines.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (oldLines[i - 1] === newLines[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to produce diff
  const result: DiffLine[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && oldLines[i - 1] === newLines[j - 1]) {
      result.unshift({
        type: 'unchanged',
        text: oldLines[i - 1],
        lineNumber: { old: i, new: j },
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      result.unshift({
        type: 'added',
        text: newLines[j - 1],
        lineNumber: { new: j },
      });
      j--;
    } else {
      result.unshift({
        type: 'removed',
        text: oldLines[i - 1],
        lineNumber: { old: i },
      });
      i--;
    }
  }

  return result;
}

/**
 * Strip HTML tags and normalize whitespace for readable diff.
 */
function stripHtml(html: string): string {
  return html
    .replace(/<\/?(p|div|br|h[1-6]|ul|ol|li|blockquote|pre|table|tr|td|th|thead|tbody)[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ── Hook ─────────────────────────────────────────────────────────────

interface UseArticleVersionsOptions {
  articleId: string;
  currentEditorId?: string;
  currentEditorName?: string;
}

export function useArticleVersions({
  articleId,
  currentEditorId = '',
  currentEditorName = '',
}: UseArticleVersionsOptions) {
  const [versions, setVersions] = useState<ArticleVersion[]>(() =>
    getArticleVersions(articleId),
  );

  /** Add a new version to the list (used by autosave / manual checkpoint). */
  const addVersion = useCallback(
    (content: string, meta: ArticleVersionMeta, source: ArticleVersion['source'] = 'autosave') => {
      const newVersion: ArticleVersion = {
        id: `ver-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        articleId,
        content,
        meta,
        editorId: currentEditorId,
        editorName: currentEditorName,
        createdAt: new Date().toISOString(),
        source,
      };
      setVersions((prev) => [newVersion, ...prev]);
      return newVersion;
    },
    [articleId, currentEditorId, currentEditorName],
  );

  /** Compute a line-based diff between two versions (content only). */
  const diffVersions = useCallback(
    (oldVersionId: string, newVersionId: string): DiffLine[] => {
      const oldVer = versions.find((v) => v.id === oldVersionId);
      const newVer = versions.find((v) => v.id === newVersionId);
      if (!oldVer || !newVer) return [];
      return computeDiff(stripHtml(oldVer.content), stripHtml(newVer.content));
    },
    [versions],
  );

  /** Compute meta changes between two versions. */
  const diffMeta = useCallback(
    (oldVersionId: string, newVersionId: string): { field: string; old: string; new: string }[] => {
      const oldVer = versions.find((v) => v.id === oldVersionId);
      const newVer = versions.find((v) => v.id === newVersionId);
      if (!oldVer || !newVer) return [];

      const changes: { field: string; old: string; new: string }[] = [];
      const fields: (keyof ArticleVersionMeta)[] = ['title', 'excerpt', 'slug', 'category', 'coverImageUrl'];

      for (const field of fields) {
        const oldVal = String(oldVer.meta[field] ?? '');
        const newVal = String(newVer.meta[field] ?? '');
        if (oldVal !== newVal) {
          changes.push({ field, old: oldVal, new: newVal });
        }
      }

      // Tags comparison
      const oldTags = oldVer.meta.tags.join(', ');
      const newTags = newVer.meta.tags.join(', ');
      if (oldTags !== newTags) {
        changes.push({ field: 'tags', old: oldTags, new: newTags });
      }

      return changes;
    },
    [versions],
  );

  /** Stats for display. */
  const stats = useMemo(() => ({
    total: versions.length,
    autosaves: versions.filter((v) => v.source === 'autosave').length,
    manual: versions.filter((v) => v.source === 'manual').length,
    checkpoints: versions.filter((v) => v.source === 'checkpoint').length,
  }), [versions]);

  return {
    versions,
    addVersion,
    diffVersions,
    diffMeta,
    stats,
  };
}