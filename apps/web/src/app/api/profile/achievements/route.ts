import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/profile/achievements - Get user achievements
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Profile Achievements API] Fetching achievements for user:', user.id);
    
    // Get user achievements
    const { data: achievements, error } = await supabase
      .from('profile_achievements')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('[Profile Achievements API] Achievements fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch achievements' }, { status: 500 });
    }
    
    // Transform to expected format
    const transformedAchievements = achievements?.map((achievement: any) => ({
      id: achievement.id,
      achievementId: achievement.achievement_id,
      title: achievement.title,
      description: achievement.description,
      iconUrl: achievement.icon_url,
      completed: achievement.completed,
      progress: achievement.progress || 0,
      total: achievement.total || 100,
      unlockedAt: achievement.unlocked_at,
      createdAt: achievement.created_at,
    })) || [];
    
    console.log('[Profile Achievements API] Achievements fetched successfully');
    return NextResponse.json({ achievements: transformedAchievements });
  } catch (error) {
    console.error('[Profile Achievements API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/profile/achievements - Update or unlock achievement
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { 
      achievementId, 
      title, 
      description, 
      iconUrl, 
      progress, 
      total, 
      completed 
    } = body;
    
    console.log('[Profile Achievements API] Updating achievement for user:', user.id);
    
    // Update or insert achievement
    const { data: achievement, error } = await supabase
      .from('profile_achievements')
      .upsert({
        user_id: user.id,
        achievement_id: achievementId,
        title: title,
        description: description,
        icon_url: iconUrl,
        progress: progress || 0,
        total: total || 100,
        completed: completed || false,
        unlocked_at: completed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id,achievement_id'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Achievements API] Achievement update error:', error);
      return NextResponse.json({ error: 'Failed to update achievement' }, { status: 500 });
    }
    
    // Award experience points for completing achievements
    if (completed && progress >= total) {
      const experienceReward = Math.floor(total / 10); // 1 XP per 10 progress points
      
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          experience_points: supabase.rpc('increment', { 
            current_value: 'experience_points', 
            increment: experienceReward 
          }),
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id);
      
      if (profileError) {
        console.error('[Profile Achievements API] Experience award error:', profileError);
        // Don't fail the request if experience award fails
      } else {
        console.log('[Profile Achievements API] Awarded', experienceReward, 'XP for achievement completion');
      }
    }
    
    console.log('[Profile Achievements API] Achievement updated successfully');
    return NextResponse.json({ achievement });
  } catch (error) {
    console.error('[Profile Achievements API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
