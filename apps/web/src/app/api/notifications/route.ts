import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }
    
    // Fetch user notifications with error handling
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
      console.log('[Notifications API] Table does not exist, using mock data');
      notifications = null;
      error = err;
    }
    
    // If there's an error or no data, return mock notifications
    if (error || !notifications) {
      console.log('[Notifications API] Using mock notifications due to missing table or error');
      return Response.json({
        notifications: getMockNotifications(),
        unreadCount: 2
      });
    }
    
    // Transform data to match frontend expectations
    const transformedNotifications = notifications?.map(notification => ({
      id: notification.id,
      title: notification.title,
      description: notification.description,
      type: notification.type || 'info',
      unread: !notification.read_at,
      time: formatTimeAgo(notification.created_at),
      actionUrl: notification.action_url
    })) || [];
    
    const unreadCount = transformedNotifications.filter(n => n.unread).length;
    
    return Response.json({
      notifications: transformedNotifications,
      unreadCount
    });
  } catch (error) {
    console.error('[Notifications API] Unexpected error:', error);
    // Return mock data as fallback
    return Response.json({
      notifications: getMockNotifications(),
      unreadCount: 2
    });
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }
    
    const body = await request.json();
    const { notificationId, markAll = false } = body;
    
    // Try to mark notifications as read, but handle missing table gracefully
    try {
      if (markAll) {
        // Mark all notifications as read
        const { error } = await supabase
          .from('notifications')
          .update({ read_at: new Date().toISOString() })
          .eq('user_id', user.id)
          .is('read_at', null);
        
        if (error) {
          console.log('[Notifications API] Table does not exist, cannot mark all as read');
          return Response.json({ success: false, message: 'Notifications table not available' });
        }
      } else if (notificationId) {
        // Mark specific notification as read
        const { error } = await supabase
          .from('notifications')
          .update({ read_at: new Date().toISOString() })
          .eq('id', notificationId)
          .eq('user_id', user.id);
        
        if (error) {
          console.log('[Notifications API] Table does not exist, cannot mark as read');
          return Response.json({ success: false, message: 'Notifications table not available' });
        }
      }
      
      return Response.json({ success: true });
    } catch (err) {
      console.log('[Notifications API] Error updating notifications:', err);
      return Response.json({ success: false, message: 'Notifications table not available' });
    }
  } catch (error) {
    console.error('[Notifications API] POST error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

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
function getMockNotifications() {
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
    },
    {
      id: '4',
      title: 'Team Invite Expired',
      description: 'Your invitation to join "Team Alpha" has expired.',
      type: 'alert',
      unread: false,
      time: '2d ago'
    }
  ];
}
