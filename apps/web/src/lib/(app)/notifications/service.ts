import { createClient } from '@/lib/supabase/server';

export type Notification = {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'alert';
  unread: boolean;
  time: string;
  actionUrl?: string;
};

export type NotificationsResponse = {
  notifications: Notification[];
  unreadCount: number;
  error?: string;
};

// Helper function to format time ago
function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

// Mock notifications for when table doesn't exist
function getMockNotifications(): Notification[] {
  return [
    {
      id: '1',
      title: 'Welcome to Winalia!',
      description: 'Get started by creating your first team or joining an existing one.',
      type: 'info',
      unread: true,
      time: '2h ago',
      actionUrl: '/teams'
    },
    {
      id: '2',
      title: 'Daily Bonus Available',
      description: 'Claim your daily bonus of 100 W-Coins and boost your progress!',
      type: 'success',
      unread: true,
      time: '5h ago',
      actionUrl: '/wallet'
    },
    {
      id: '3',
      title: 'New Shop Items',
      description: 'Check out the latest avatar collections in the shop.',
      type: 'info',
      unread: false,
      time: '1d ago',
      actionUrl: '/shop'
    }
  ];
}

/**
 * Fetch user notifications
 */
export async function getNotifications(): Promise<NotificationsResponse> {
  try {
    // Handle client-side vs server-side
    let supabase;
    try {
      // Try server-side first
      const { createClient: createServerClient } = await import('@/lib/supabase/server');
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      supabase = createServerClient(cookieStore);
    } catch {
      // Fall back to client-side
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return {
        notifications: [],
        unreadCount: 0,
        error: 'Not authenticated'
      };
    }
    
    // Fetch user notifications directly with error handling
    let notifications;
    let error;
    
    try {
      const result = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);
      
      notifications = result.data;
      error = result.error;
    } catch (err) {
      console.log('[Notifications Service] Table does not exist, using mock data');
      notifications = null;
      error = err;
    }
    
    // If there's an error or no data, return mock notifications
    if (error || !notifications) {
      console.log('[Notifications Service] Using mock notifications due to missing table or error');
      const mockNotifications = getMockNotifications();
      return {
        notifications: mockNotifications,
        unreadCount: mockNotifications.filter(n => n.unread).length
      };
    }
    
    // Transform data to match frontend expectations
    const transformedNotifications = notifications?.map(notification => ({
      id: notification.id,
      title: notification.title,
      description: notification.description,
      type: (notification.type as Notification['type']) || 'info',
      unread: !notification.read_at,
      time: formatTimeAgo(notification.created_at),
      actionUrl: notification.action_url
    })) || [];
    
    const unreadCount = transformedNotifications.filter(n => n.unread).length;
    
    return {
      notifications: transformedNotifications,
      unreadCount
    };
  } catch (error) {
    console.error('[Notifications Service] Unexpected error:', error);
    // Return mock data as fallback
    const mockNotifications = getMockNotifications();
    return {
      notifications: mockNotifications,
      unreadCount: mockNotifications.filter(n => n.unread).length
    };
  }
}
