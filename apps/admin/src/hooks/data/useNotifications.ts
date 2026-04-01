import { useState, useMemo, useCallback } from 'react';
import { mockNotifications } from '@/lib/data/mockNotifications';
import type { Notification, NotificationCategory } from '@/types/notifications';

type NotificationFilter = 'all' | NotificationCategory;

interface UseNotificationsOptions {
  userId: string;
}

export function useNotifications({ userId }: UseNotificationsOptions) {
  const [notifications, setNotifications] = useState<Notification[]>(() => mockNotifications);
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return notifications;
    return notifications.filter((n) => n.category === filter);
  }, [notifications, filter]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications],
  );

  const categoryCount = useMemo(() => {
    const counts: Record<NotificationCategory, number> = {
      system: 0,
      users: 0,
      financial: 0,
      kyc: 0,
      support: 0,
      gaming: 0,
      shop: 0,
      blog: 0,
    };
    
    notifications.forEach((n) => {
      if (!n.isRead) {
        counts[n.category]++;
      }
    });
    
    return counts;
  }, [notifications]);

  const markRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  const addNotification = useCallback((notification: Notification) => {
    setNotifications((prev) => [notification, ...prev]);
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return {
    notifications: filtered,
    allNotifications: notifications,
    unreadCount,
    categoryCount,
    filter,
    setFilter,
    markRead,
    markAllRead,
    addNotification,
    deleteNotification,
  };
}
