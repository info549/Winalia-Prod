/**
 * Blog article status styling utilities.
 * Single source of truth for status pill classes and labels.
 */
import type { BlogArticleStatus } from '@/types';
import { ARTICLE_STATUS_LABELS } from '@/types';

/** Tailwind classes for each article status pill. */
export function getStatusClasses(status: BlogArticleStatus): string {
  switch (status) {
    case 'draft':
      return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400';
    case 'pending_review':
      return 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400';
    case 'revision_required':
      return 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400';
    case 'approved':
      return 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400';
    case 'published':
      return 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400';
    case 'rejected':
      return 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400';
    case 'archived':
      return 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-500/20 dark:text-blue-light-400';
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400';
  }
}

/** Human-readable label for a status. */
export function getStatusLabel(status: BlogArticleStatus): string {
  return ARTICLE_STATUS_LABELS[status] ?? status;
}

/** Icon name (lucide) suggestion per status for timeline rendering. */
export function getStatusIcon(status: BlogArticleStatus): string {
  switch (status) {
    case 'draft': return 'file-text';
    case 'pending_review': return 'clock';
    case 'revision_required': return 'message-circle';
    case 'approved': return 'check-circle';
    case 'published': return 'globe';
    case 'rejected': return 'x-circle';
    case 'archived': return 'archive';
    default: return 'circle';
  }
}

/** Dot color for timeline entries. */
export function getStatusDotColor(status: BlogArticleStatus): string {
  switch (status) {
    case 'draft': return 'bg-gray-400';
    case 'pending_review': return 'bg-warning-500';
    case 'revision_required': return 'bg-orange-500';
    case 'approved': return 'bg-brand-500';
    case 'published': return 'bg-success-500';
    case 'rejected': return 'bg-error-500';
    case 'archived': return 'bg-blue-light-500';
    default: return 'bg-gray-400';
  }
}