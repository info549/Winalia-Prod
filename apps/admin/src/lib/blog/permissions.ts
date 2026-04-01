import type { AdminUser, BlogArticle, BlogAction } from '@/types';
import { blogPermissions } from '@/types';

/**
 * Check whether `user` is allowed to perform `action` on `article`.
 *
 * For ownership-scoped actions (`*_own`) the check passes only when the user
 * is the article author — unless they also hold the `*_any` variant.
 *
 * Usage:
 *   if (!canManageArticle(user, article, 'blog:edit_own')) { showToast(); return; }
 */
export function canManageArticle(
  user: AdminUser | null,
  article: BlogArticle | null,
  action: BlogAction,
): boolean {
  if (!user) return false;

  const allowedRoles = blogPermissions[action];
  if (!allowedRoles.includes(user.role)) return false;

  // Ownership-scoped actions for journalists
  if (user.role === 'journalist' && article) {
    const isOwner = article.authorId === user.id;

    if (!isOwner) {
      // Check if they have the "any" variant instead
      const anyAction = action.replace('_own', '_any') as BlogAction;
      if (anyAction !== action && blogPermissions[anyAction]) {
        return blogPermissions[anyAction].includes(user.role);
      }
      return false;
    }
  }

  return true;
}

/**
 * Returns a human-readable denial message for a given blog action.
 */
export function getDenialMessage(action: BlogAction): string {
  const messages: Partial<Record<BlogAction, string>> = {
    'blog:edit_any': 'You can only edit your own articles.',
    'blog:edit_own': 'You don\u2019t have permission to edit this article.',
    'blog:delete_any': 'You can only delete your own articles.',
    'blog:delete_own': 'You don\u2019t have permission to delete this article.',
    'blog:publish': 'Only admins and management can publish articles.',
    'blog:review': 'Only admins and management can review articles.',
  };
  return messages[action] ?? 'You don\u2019t have permission to perform this action.';
}