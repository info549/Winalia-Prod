import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/profile/settings - Get user profile settings
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Profile Settings API] Fetching settings for user:', user.id);
    
    const { data: settings, error } = await supabase
      .from('profile_settings')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Settings API] Settings fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
    }
    
    // Return default settings if none exist
    const defaultSettings = {
      privacy_level: 'public',
      show_online_status: true,
      show_match_history: true,
      show_earnings: true,
      allow_friend_requests: true,
      email_notifications: true,
      push_notifications: true,
    };
    
    const userSettings = settings || defaultSettings;
    
    console.log('[Profile Settings API] Settings fetched successfully');
    return NextResponse.json({ settings: userSettings });
  } catch (error) {
    console.error('[Profile Settings API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/profile/settings - Update user profile settings
export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { 
      privacyLevel, 
      showOnlineStatus, 
      showMatchHistory, 
      showEarnings, 
      allowFriendRequests, 
      emailNotifications, 
      pushNotifications 
    } = body;
    
    console.log('[Profile Settings API] Updating settings for user:', user.id);
    
    const { data: settings, error } = await supabase
      .from('profile_settings')
      .upsert({
        user_id: user.id,
        privacy_level: privacyLevel || 'public',
        show_online_status: showOnlineStatus !== undefined ? showOnlineStatus : true,
        show_match_history: showMatchHistory !== undefined ? showMatchHistory : true,
        show_earnings: showEarnings !== undefined ? showEarnings : true,
        allow_friend_requests: allowFriendRequests !== undefined ? allowFriendRequests : true,
        email_notifications: emailNotifications !== undefined ? emailNotifications : true,
        push_notifications: pushNotifications !== undefined ? pushNotifications : true,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Settings API] Settings update error:', error);
      return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
    }
    
    console.log('[Profile Settings API] Settings updated successfully');
    return NextResponse.json({ settings });
  } catch (error) {
    console.error('[Profile Settings API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
