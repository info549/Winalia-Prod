import { useCallback } from 'react';
import type { BlogNotification, BlogNotificationType, NotificationChannel } from '@/types';

// ── Email stub ───────────────────────────────────────────────────────

/**
 * Stub for sending email notifications.
 * Logs to console in dev; replace with actual email service integration later.
 */
function sendEmailStub(recipientId: string, type: BlogNotificationType, message: string) {
  // eslint-disable-next-line no-console
  console.log(`[EMAIL STUB] To: ${recipientId} | Type: ${type} | Message: ${message}`);
}

// ── Hook ─────────────────────────────────────────────────────────────

interface UseNotificationActionsOptions {
  /** Callback to add a notification to the local state (from useNotifications). */
  addNotification?: (notification: BlogNotification) => void;
}

export function useNotificationActions({ addNotification }: UseNotificationActionsOptions = {}) {
  /**
   * Send a notification to one or more recipients.
   * - `in_app` channel: adds to local state via addNotification callback.
   * - `email` channel: calls the email stub function.
   * - Default channel is `in_app`.
   */
  const send = useCallback(
    ({
      recipientIds,
      recipientRoles,
      type,
      message,
      articleId,
      articleTitle,
      channel = 'in_app',
    }: {
      recipientIds: string[];
      recipientRoles?: Record<string, string>;
      type: BlogNotificationType;
      message: string;
      articleId: string;
      articleTitle?: string;
      channel?: NotificationChannel;
    }) => {
      for (const recipientId of recipientIds) {
        const notification: BlogNotification = {
          id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          recipientId,
          role: recipientRoles?.[recipientId] ?? '',
          type,
          message,
          articleId,
          articleTitle,
          createdAt: new Date().toISOString(),
          isRead: false,
          channel,
        };

        if (channel === 'in_app' || channel === 'email') {
          // Always add to in-app list
          addNotification?.(notification);
        }

        if (channel === 'email') {
          sendEmailStub(recipientId, type, message);
        }
      }
    },
    [addNotification],
  );

  return { send };
}
