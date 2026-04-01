import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';
import { ARTICLE_STATUS_TRANSITIONS, LOCKED_STATUSES } from '@/types';
import type { BlogArticleSummary, BlogArticleStatus, ArticleStatusHistory, BlogNotificationType, NotificationChannel, BlogAuditAction, BlogAuditLog } from '@/types';
import type { BlogArticlesAction } from '../data/useBlogArticlesData';

export interface WorkflowNotifyPayload {
  recipientIds: string[];
  recipientRoles?: Record<string, string>;
  type: BlogNotificationType;
  message: string;
  articleId: string;
  articleTitle?: string;
  channel?: NotificationChannel;
}

interface UseArticleWorkflowOptions {
  articles: BlogArticleSummary[];
  dispatch: React.Dispatch<BlogArticlesAction>;
  currentUserId: string;
  currentUserName: string;
  currentUserRole: string;
  /** Optional callback to send notifications on workflow events. */
  onNotify?: (payload: WorkflowNotifyPayload) => void;
  /** Admin user IDs to notify on submit events (reviewer pool). */
  adminUserIds?: string[];
  /** Optional callback to append an audit log entry on every action. */
  onAuditLog?: (entry: BlogAuditLog) => void;
}

function createHistoryEntry(
  articleId: string,
  fromStatus: BlogArticleStatus | null,
  toStatus: BlogArticleStatus,
  userId: string,
  userName: string,
  note?: string,
): ArticleStatusHistory {
  return {
    id: `sh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    articleId,
    fromStatus,
    toStatus,
    userId,
    userName,
    note,
    timestamp: new Date().toISOString(),
  };
}

function canTransition(from: BlogArticleStatus, to: BlogArticleStatus): boolean {
  return ARTICLE_STATUS_TRANSITIONS[from]?.includes(to) ?? false;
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

export function useArticleWorkflow({
  articles,
  dispatch,
  currentUserId,
  currentUserName,
  currentUserRole,
  onNotify,
  adminUserIds = [],
  onAuditLog,
}: UseArticleWorkflowOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<BlogArticlesAction>(dispatch);
  const { addToast } = useToast();

  const isAdmin = currentUserRole === 'admin' || currentUserRole === 'management';

  /** Helper to emit an audit log entry. */
  const audit = useCallback(
    (articleId: string, action: BlogAuditAction, details: string) => {
      onAuditLog?.(makeAuditEntry(articleId, action, currentUserId, currentUserName, currentUserRole, details));
    },
    [onAuditLog, currentUserId, currentUserName, currentUserRole],
  );

  /** Check if the article is locked for the current user (journalist). */
  const isLockedForUser = useCallback(
    (article: BlogArticleSummary): boolean => {
      if (isAdmin) return false;
      return LOCKED_STATUSES.includes(article.status);
    },
    [isAdmin],
  );

  /** Generic transition helper. */
  const transition = useCallback(
    async (
      articleId: string,
      toStatus: BlogArticleStatus,
      opts: {
        note?: string;
        toast: { title: string; message: string };
        errorToast: { title: string; message: string };
        extraUpdates?: Partial<BlogArticleSummary>;
      },
    ): Promise<boolean> => {
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      if (!canTransition(article.status, toStatus)) {
        addToast({
          type: 'error',
          title: 'Invalid Transition',
          message: `Cannot move from "${article.status.replace('_', ' ')}" to "${toStatus.replace('_', ' ')}".`,
        });
        return false;
      }

      const now = new Date().toISOString();
      const entry = createHistoryEntry(
        articleId,
        article.status,
        toStatus,
        currentUserId,
        currentUserName,
        opts.note,
      );

      return run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: {
            status: toStatus,
            updatedAt: now,
            statusHistory: [...article.statusHistory, entry],
            ...opts.extraUpdates,
          },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: opts.toast,
        errorToast: opts.errorToast,
      });
    },
    [articles, run, currentUserId, currentUserName, addToast],
  );

  // ── Workflow actions ────────────────────────────────────────────────

  const submitForReview = useCallback(
    async (articleId: string) => {
      const article = articles.find((a) => a.id === articleId);
      const ok = await transition(articleId, 'pending_review', {
        toast: { title: 'Submitted for Review', message: `"${article?.title}" is now pending review` },
        errorToast: { title: 'Submit Failed', message: 'Failed to submit for review' },
      });
      if (ok && article && onNotify && adminUserIds.length > 0) {
        onNotify({ recipientIds: adminUserIds, type: 'article_submitted', message: `${currentUserName} submitted "${article.title}" for review.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'status_change', `Status changed from draft to pending_review`);
      return ok;
    },
    [articles, transition, onNotify, adminUserIds, currentUserName, audit],
  );

  const requestRevision = useCallback(
    async (articleId: string, note?: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can request revisions.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      const ok = await transition(articleId, 'revision_required', {
        note: note || 'Revisions requested by reviewer.',
        toast: { title: 'Revision Requested', message: `"${article?.title}" returned for revisions` },
        errorToast: { title: 'Action Failed', message: 'Failed to request revision' },
      });
      if (ok && article && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_revision_requested', message: `${currentUserName} requested revisions on "${article.title}".${note ? ` Note: ${note}` : ''}`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'status_change', `Status changed from pending_review to revision_required${note ? `. Note: ${note}` : ''}`);
      return ok;
    },
    [articles, transition, isAdmin, addToast, onNotify, currentUserName, audit],
  );

  const approve = useCallback(
    async (articleId: string, note?: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can approve articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      const ok = await transition(articleId, 'approved', {
        note,
        toast: { title: 'Article Approved', message: `"${article?.title}" approved and ready to publish` },
        errorToast: { title: 'Approve Failed', message: 'Failed to approve article' },
        extraUpdates: { reviewedBy: currentUserId },
      });
      if (ok && article && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_approved', message: `${currentUserName} approved "${article.title}".`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'status_change', `Status changed from ${article?.status} to approved${note ? `. Note: ${note}` : ''}`);
      return ok;
    },
    [articles, transition, isAdmin, addToast, currentUserId, onNotify, currentUserName, audit],
  );

  const reject = useCallback(
    async (articleId: string, note?: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can reject articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      const ok = await transition(articleId, 'rejected', {
        note: note || 'Article rejected.',
        toast: { title: 'Article Rejected', message: `"${article?.title}" has been rejected` },
        errorToast: { title: 'Reject Failed', message: 'Failed to reject article' },
      });
      if (ok && article && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_rejected', message: `${currentUserName} rejected "${article.title}".${note ? ` Reason: ${note}` : ''}`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'status_change', `Status changed from ${article?.status} to rejected${note ? `. Reason: ${note}` : ''}`);
      return ok;
    },
    [articles, transition, isAdmin, addToast, onNotify, currentUserName, audit],
  );

  const publish = useCallback(
    async (articleId: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can publish articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      const now = new Date().toISOString();
      const ok = await transition(articleId, 'published', {
        toast: { title: 'Article Published', message: `"${article?.title}" is now live` },
        errorToast: { title: 'Publish Failed', message: 'Failed to publish article' },
        extraUpdates: { publishedAt: now },
      });
      if (ok && article && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_published', message: `"${article.title}" has been published.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'published', 'Article published');
      return ok;
    },
    [articles, transition, isAdmin, addToast, onNotify, audit],
  );

  const archive = useCallback(
    async (articleId: string, note?: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can archive articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      const ok = await transition(articleId, 'archived', {
        note,
        toast: { title: 'Article Archived', message: `"${article?.title}" has been archived` },
        errorToast: { title: 'Archive Failed', message: 'Failed to archive article' },
      });
      if (ok) audit(articleId, 'archived', `Article archived${note ? `. Note: ${note}` : ''}`);
      return ok;
    },
    [articles, transition, isAdmin, addToast, audit],
  );

  /** Schedule publish: approve + set a future publish datetime. */
  const schedulePublish = useCallback(
    async (articleId: string, scheduledAt: string, note?: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can schedule publishing.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      // If currently pending_review, approve first then schedule
      const toStatus: BlogArticleStatus = article.status === 'pending_review' ? 'approved' : article.status === 'approved' ? 'approved' : article.status;
      if (article.status !== 'pending_review' && article.status !== 'approved') {
        addToast({ type: 'error', title: 'Cannot Schedule', message: 'Only pending or approved articles can be scheduled.' });
        return false;
      }

      const now = new Date().toISOString();
      const entry = createHistoryEntry(
        articleId,
        article.status,
        'approved',
        currentUserId,
        currentUserName,
        note || `Scheduled for publish at ${new Date(scheduledAt).toLocaleString()}`,
      );

      const ok = await run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: {
            status: 'approved',
            updatedAt: now,
            scheduledPublishAt: scheduledAt,
            reviewedBy: currentUserId,
            statusHistory: [...article.statusHistory, entry],
          },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Publish Scheduled', message: `"${article.title}" scheduled for ${new Date(scheduledAt).toLocaleString()}` },
        errorToast: { title: 'Schedule Failed', message: 'Failed to schedule publish' },
      });
      if (ok && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_scheduled', message: `"${article.title}" scheduled for publish at ${new Date(scheduledAt).toLocaleString()}.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'scheduled', `Scheduled for publish at ${new Date(scheduledAt).toLocaleString()}`);
      return ok;
    },
    [articles, run, isAdmin, addToast, currentUserId, currentUserName, onNotify, audit],
  );

  /** Unpublish: move a published article back to draft. */
  const unpublish = useCallback(
    async (articleId: string, note?: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can unpublish articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      const now = new Date().toISOString();
      const ok = await transition(articleId, 'draft', {
        note: note || 'Unpublished by admin.',
        toast: { title: 'Article Unpublished', message: `"${article?.title}" has been unpublished` },
        errorToast: { title: 'Unpublish Failed', message: 'Failed to unpublish article' },
        extraUpdates: { unpublishedAt: now },
      });
      if (ok && article && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_unpublished', message: `"${article.title}" has been unpublished.${note ? ` Note: ${note}` : ''}`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'unpublished', `Article unpublished${note ? `. Note: ${note}` : ''}`);
      return ok;
    },
    [articles, transition, isAdmin, addToast, onNotify, audit],
  );

  /** Toggle featured flag on a published article. */
  const toggleFeatured = useCallback(
    async (articleId: string): Promise<boolean> => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can feature articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      const newVal = !article.featured;
      const now = new Date().toISOString();
      const ok = await run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: { featured: newVal, updatedAt: now },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: newVal ? 'Article Featured' : 'Feature Removed', message: `"${article.title}" ${newVal ? 'is now featured' : 'is no longer featured'}` },
        errorToast: { title: 'Update Failed', message: 'Failed to update featured status' },
      });
      if (ok && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_featured', message: `"${article.title}" ${newVal ? 'has been featured' : 'is no longer featured'}.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'featured_toggled', `Featured: ${article.featured ? 'ON' : 'OFF'} → ${newVal ? 'ON' : 'OFF'}`);
      return ok;
    },
    [articles, run, isAdmin, addToast, onNotify, audit],
  );

  /** Toggle pinned flag on a published article. */
  const togglePinned = useCallback(
    async (articleId: string): Promise<boolean> => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can pin articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      const newVal = !article.pinned;
      const now = new Date().toISOString();
      const ok = await run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: { pinned: newVal, updatedAt: now },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: newVal ? 'Article Pinned' : 'Pin Removed', message: `"${article.title}" ${newVal ? 'is now pinned' : 'is no longer pinned'}` },
        errorToast: { title: 'Update Failed', message: 'Failed to update pinned status' },
      });
      if (ok && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_pinned', message: `"${article.title}" ${newVal ? 'has been pinned' : 'is no longer pinned'}.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'pinned_toggled', `Pinned: ${article.pinned ? 'ON' : 'OFF'} → ${newVal ? 'ON' : 'OFF'}`);
      return ok;
    },
    [articles, run, isAdmin, addToast, onNotify, audit],
  );

  /** Reschedule: update the scheduled publish datetime. */
  const reschedulePublish = useCallback(
    async (articleId: string, newScheduledAt: string): Promise<boolean> => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can reschedule publishing.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article || !article.scheduledPublishAt) {
        addToast({ type: 'error', title: 'Not Scheduled', message: 'This article is not currently scheduled.' });
        return false;
      }

      const now = new Date().toISOString();
      const entry = createHistoryEntry(
        articleId,
        article.status,
        article.status,
        currentUserId,
        currentUserName,
        `Rescheduled from ${new Date(article.scheduledPublishAt).toLocaleString()} to ${new Date(newScheduledAt).toLocaleString()}`,
      );

      const ok = await run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: {
            scheduledPublishAt: newScheduledAt,
            updatedAt: now,
            statusHistory: [...article.statusHistory, entry],
          },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Rescheduled', message: `"${article.title}" rescheduled to ${new Date(newScheduledAt).toLocaleString()}` },
        errorToast: { title: 'Reschedule Failed', message: 'Failed to reschedule publish' },
      });
      if (ok && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_scheduled', message: `"${article.title}" rescheduled to ${new Date(newScheduledAt).toLocaleString()}.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'schedule_changed', `Rescheduled from ${new Date(article.scheduledPublishAt).toLocaleString()} to ${new Date(newScheduledAt).toLocaleString()}`);
      return ok;
    },
    [articles, run, isAdmin, addToast, currentUserId, currentUserName, onNotify, audit],
  );

  /** Cancel schedule: remove the scheduled datetime (keep article as approved). */
  const cancelSchedule = useCallback(
    async (articleId: string): Promise<boolean> => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can cancel scheduled publishing.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article || !article.scheduledPublishAt) return false;

      const now = new Date().toISOString();
      const entry = createHistoryEntry(
        articleId,
        article.status,
        article.status,
        currentUserId,
        currentUserName,
        'Scheduled publish cancelled.',
      );

      const ok = await run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: {
            scheduledPublishAt: undefined,
            updatedAt: now,
            statusHistory: [...article.statusHistory, entry],
          },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Schedule Cancelled', message: `Scheduled publish for "${article.title}" has been cancelled` },
        errorToast: { title: 'Cancel Failed', message: 'Failed to cancel scheduled publish' },
      });
      if (ok && onNotify) {
        onNotify({ recipientIds: [article.authorId], type: 'article_schedule_cancelled', message: `Scheduled publish for "${article.title}" has been cancelled.`, articleId, articleTitle: article.title });
      }
      if (ok) audit(articleId, 'schedule_cancelled', `Scheduled publish cancelled for "${article.title}"`);
      return ok;
    },
    [articles, run, isAdmin, addToast, currentUserId, currentUserName, onNotify, audit],
  );

  /** Inline edit: admin overrides article fields before publish. */
  const inlineEdit = useCallback(
    async (articleId: string, updates: Partial<BlogArticleSummary>) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can edit during review.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      const now = new Date().toISOString();
      const ok = await run({
        optimistic: {
          type: 'UPDATE_ARTICLE',
          articleId,
          updates: { ...updates, updatedAt: now },
        },
        rollback: { type: 'ROLLBACK', articles: [...articles] },
        toast: { title: 'Article Updated', message: `"${article.title}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update article' },
      });
      if (ok) {
        const fields = Object.keys(updates).join(', ');
        audit(articleId, 'inline_edit', `Inline edit: updated ${fields}`);
      }
      return ok;
    },
    [articles, run, isAdmin, addToast, audit],
  );

  /** Unlock: admin moves a rejected/archived article back to draft so journalist can edit. */
  const unlock = useCallback(
    async (articleId: string) => {
      if (!isAdmin) {
        addToast({ type: 'error', title: 'Unauthorized', message: 'Only admins can unlock articles.' });
        return false;
      }
      const article = articles.find((a) => a.id === articleId);
      if (!article) return false;

      if (article.status !== 'rejected' && article.status !== 'archived') {
        addToast({ type: 'error', title: 'Cannot Unlock', message: 'Only rejected or archived articles can be unlocked.' });
        return false;
      }

      const ok = await transition(articleId, 'draft', {
        note: 'Unlocked by admin for further editing.',
        toast: { title: 'Article Unlocked', message: `"${article.title}" is now editable again` },
        errorToast: { title: 'Unlock Failed', message: 'Failed to unlock article' },
      });
      if (ok) audit(articleId, 'unlocked', `Article unlocked from ${article.status} to draft`);
      return ok;
    },
    [articles, transition, isAdmin, addToast, audit],
  );

  return {
    submitForReview,
    requestRevision,
    approve,
    reject,
    publish,
    unpublish,
    archive,
    unlock,
    schedulePublish,
    reschedulePublish,
    cancelSchedule,
    toggleFeatured,
    togglePinned,
    inlineEdit,
    isLockedForUser,
    isSubmitting,
    error,
  };
}
