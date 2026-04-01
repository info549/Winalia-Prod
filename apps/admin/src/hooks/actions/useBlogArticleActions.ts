import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';
import type { BlogArticleSummary, BlogCategory, ArticleStatusHistory, BlogAuditLog, BlogAuditAction } from '@/types';
import type { BlogArticlesAction } from '../data/useBlogArticlesData';

interface UseBlogArticleActionsOptions {
  articles: BlogArticleSummary[];
  dispatch: React.Dispatch<BlogArticlesAction>;
  currentUserId: string;
  currentUserName: string;
  currentUserRole?: string;
  /** Optional callback to append an audit log entry on every action. */
  onAuditLog?: (entry: BlogAuditLog) => void;
}

function makeAuditEntry(
  articleId: string,
  action: BlogAuditAction,
  actorId: string,
  actorName: string,
  role: string,
  details: string,
): BlogAuditLog {
  return {
    id: `audit_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    articleId,
    action,
    actorId,
    actorName,
    role,
    details,
    createdAt: new Date().toISOString(),
  };
}

export function useBlogArticleActions({
  articles,
  dispatch,
  currentUserId,
  currentUserName,
  currentUserRole = '',
  onAuditLog,
}: UseBlogArticleActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<BlogArticlesAction>(dispatch);
  const { addToast } = useToast();

  const audit = useCallback(
    (articleId: string, action: BlogAuditAction, details: string) => {
      onAuditLog?.(makeAuditEntry(articleId, action, currentUserId, currentUserName, currentUserRole, details));
    },
    [onAuditLog, currentUserId, currentUserName, currentUserRole],
  );

  // Create a new draft article
  const createArticle = useCallback(
    async (data: {
      title: string;
      excerpt: string;
      category: BlogCategory;
      tags: string[];
    }): Promise<{ success: boolean; articleId?: string }> => {
      if (!data.title.trim()) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Title is required' });
        return { success: false };
      }

      const now = new Date().toISOString();
      const slug = data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      // Generate article ID upfront
      const articleId = `blog_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

      const historyEntry: ArticleStatusHistory = {
        id: `sh_${Date.now()}`,
        articleId: articleId,
        fromStatus: null,
        toStatus: 'draft',
        userId: currentUserId,
        userName: currentUserName,
        timestamp: now,
      };

      const newArticle: BlogArticleSummary = {
        id: articleId,
        title: data.title,
        slug,
        excerpt: data.excerpt,
        coverImageUrl: undefined,
        category: data.category,
        authorId: currentUserId,
        authorName: currentUserName,
        status: 'draft',
        tags: data.tags,
        createdAt: now,
        updatedAt: now,
        statusHistory: [historyEntry],
      };

      const ok = await run({
        optimistic: { type: 'ADD_ARTICLE', article: newArticle },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Article Created', message: `"${data.title}" saved as draft` },
        errorToast: { title: 'Create Failed', message: 'Failed to create article' },
        apiOptions: { delay: 300, shouldFail: false }, // Disable random failure for article creation
      });
      
      if (ok) {
        audit(articleId, 'article_created', `Created article "${data.title}"`);
      }
      
      // Always return the articleId if we generated it, even if the optimistic update failed
      // This allows the caller to use it for navigation
      return { success: ok, articleId: articleId };
    },
    [run, articles, currentUserId, currentUserName, addToast, audit],
  );

  // Duplicate an existing article as a new draft
  const duplicateArticle = useCallback(
    async (articleId: string): Promise<boolean> => {
      const source = articles.find((a) => a.id === articleId);
      if (!source) return false;

      const now = new Date().toISOString();
      const dupId = `blog_${Date.now()}`;
      const dupHistory: ArticleStatusHistory = {
        id: `sh_${Date.now()}`,
        articleId: dupId,
        fromStatus: null,
        toStatus: 'draft',
        userId: currentUserId,
        userName: currentUserName,
        note: `Duplicated from "${source.title}"`,
        timestamp: now,
      };

      const duplicate: BlogArticleSummary = {
        ...source,
        id: dupId,
        title: `${source.title} (Copy)`,
        slug: `${source.slug}-copy-${Date.now()}`,
        status: 'draft',
        authorId: currentUserId,
        authorName: currentUserName,
        publishedAt: undefined,
        reviewedBy: undefined,
        reviewNote: undefined,
        createdAt: now,
        updatedAt: now,
        statusHistory: [dupHistory],
      };

      const ok = await run({
        optimistic: { type: 'ADD_ARTICLE', article: duplicate },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Article Duplicated', message: `Copy of "${source.title}" created` },
        errorToast: { title: 'Duplicate Failed', message: 'Failed to duplicate article' },
      });
      if (ok) audit(duplicate.id, 'article_duplicated', `Duplicated from "${source.title}" (${source.id})`);
      return ok;
    },
    [run, articles, currentUserId, currentUserName, audit],
  );

  // Autosave a draft (silent — no toast on success, only on failure)
  const autosaveDraft = useCallback(
    async (
      articleId: string,
      updates: Partial<Pick<BlogArticleSummary, 'title' | 'excerpt' | 'tags' | 'category' | 'coverImageUrl'>>,
    ): Promise<boolean> => {
      const now = new Date().toISOString();
      return run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: { ...updates, updatedAt: now },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: '', message: '' }, // silent
        errorToast: { title: 'Autosave Failed', message: 'Could not save changes' },
        apiOptions: { delay: 300 },
      });
    },
    [run, articles],
  );

  // Delete a draft article
  const deleteDraft = useCallback(
    async (articleId: string): Promise<boolean> => {
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      if (article.status !== 'draft' && article.status !== 'revision_required') {
        addToast({
          type: 'error',
          title: 'Cannot Delete',
          message: 'Only draft or revision-required articles can be deleted.',
        });
        return false;
      }

      if (!confirm(`Delete "${article.title}"? This cannot be undone.`)) {
        return false;
      }

      const ok = await run({
        optimistic: { type: 'REMOVE_ARTICLE', articleId },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Article Deleted', message: `"${article.title}" has been deleted` },
        errorToast: { title: 'Delete Failed', message: 'Failed to delete article' },
        apiOptions: { delay: 800 },
      });
      if (ok) audit(articleId, 'article_deleted', `Deleted article "${article.title}"`);
      return ok;
    },
    [run, articles, addToast, audit],
  );

  return {
    createArticle,
    duplicateArticle,
    autosaveDraft,
    deleteDraft,
    isSubmitting,
    error,
  };
}
