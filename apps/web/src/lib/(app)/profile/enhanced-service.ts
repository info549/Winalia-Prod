/**
 * Enhanced Profile Service
 * Comprehensive backend logic for profile operations
 */

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export type ProfileStatistics = {
  recent: {
    period: string;
    matchesPlayed: number;
    matchesWon: number;
    matchesLost: number;
    winRate: number;
    earnings: number;
    experienceGained: number;
    currentStreak: number;
    bestStreak: number;
  };
  allTime: {
    matchesPlayed: number;
    totalEarnings: number;
    winRate: number;
    experiencePoints: number;
    level: number;
  };
  dailyPerformance: Array<{
    date: string;
    matchesPlayed: number;
    matchesWon: number;
    earnings: number;
    experienceGained: number;
    winRate: number;
    currentStreak: number;
  }>;
};

export type ProfileAchievement = {
  id: string;
  achievementId: string;
  title: string;
  description: string;
  iconUrl: string | null;
  completed: boolean;
  progress: number;
  total: number;
  unlockedAt: string | null;
  createdAt: string;
};

export type ProfileSocial = {
  id: string;
  platform: string;
  url: string;
  verified: boolean;
  createdAt: string;
};

export type ProfileSettings = {
  privacy_level: 'public' | 'friends' | 'private';
  show_online_status: boolean;
  show_match_history: boolean;
  show_earnings: boolean;
  allow_friend_requests: boolean;
  email_notifications: boolean;
  push_notifications: boolean;
};

/**
 * Get comprehensive profile statistics
 */
export async function getProfileStatistics(userId: string): Promise<ProfileStatistics> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Fetching statistics for user:', userId);
    
    // Get recent statistics (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const { data: recentStats, error: recentError } = await supabase
      .from('profile_statistics')
      .select('*')
      .eq('user_id', userId)
      .gte('stat_date', thirtyDaysAgo.toISOString().split('T')[0])
      .order('stat_date', { ascending: false });
    
    if (recentError) {
      console.error('[Profile Service] Recent stats error:', recentError);
      throw new Error('Failed to fetch recent statistics');
    }
    
    // Get all-time statistics
    const { data: allTimeStats, error: allTimeError } = await supabase
      .from('profiles')
      .select('total_matches, total_earnings, win_rate, experience_points, level')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (allTimeError) {
      console.error('[Profile Service] All-time stats error:', allTimeError);
      throw new Error('Failed to fetch all-time statistics');
    }
    
    // Calculate aggregated statistics
    const aggregatedStats = recentStats?.reduce((acc: any, stat: any) => ({
      matchesPlayed: acc.matchesPlayed + (stat.matches_played || 0),
      matchesWon: acc.matchesWon + (stat.matches_won || 0),
      matchesLost: acc.matchesLost + (stat.matches_lost || 0),
      earnings: acc.earnings + (stat.earnings || 0),
      experienceGained: acc.experienceGained + (stat.experience_gained || 0),
      currentStreak: Math.max(acc.currentStreak, stat.current_streak || 0),
      bestStreak: Math.max(acc.bestStreak, stat.best_streak || 0),
    }), {
      matchesPlayed: 0,
      matchesWon: 0,
      matchesLost: 0,
      earnings: 0,
      experienceGained: 0,
      currentStreak: 0,
      bestStreak: 0,
    }) || {
      matchesPlayed: 0,
      matchesWon: 0,
      matchesLost: 0,
      earnings: 0,
      experienceGained: 0,
      currentStreak: 0,
      bestStreak: 0,
    };
    
    // Calculate win rate
    const winRate = aggregatedStats.matchesPlayed > 0 
      ? (aggregatedStats.matchesWon / aggregatedStats.matchesPlayed) * 100 
      : 0;
    
    // Get daily performance data for charts
    const dailyPerformance = recentStats?.map((stat: any) => ({
      date: stat.stat_date,
      matchesPlayed: stat.matches_played || 0,
      matchesWon: stat.matches_won || 0,
      earnings: stat.earnings || 0,
      experienceGained: stat.experience_gained || 0,
      winRate: stat.matches_played > 0 
        ? ((stat.matches_won || 0) / stat.matches_played) * 100 
        : 0,
      currentStreak: stat.current_streak || 0,
    })) || [];
    
    const statistics: ProfileStatistics = {
      recent: {
        period: '30 days',
        matchesPlayed: aggregatedStats.matchesPlayed,
        matchesWon: aggregatedStats.matchesWon,
        matchesLost: aggregatedStats.matchesLost,
        winRate: Math.round(winRate * 100) / 100,
        earnings: aggregatedStats.earnings,
        experienceGained: aggregatedStats.experienceGained,
        currentStreak: aggregatedStats.currentStreak,
        bestStreak: aggregatedStats.bestStreak,
      },
      allTime: {
        matchesPlayed: allTimeStats?.total_matches || 0,
        totalEarnings: allTimeStats?.total_earnings || 0,
        winRate: allTimeStats?.win_rate || 0,
        experiencePoints: allTimeStats?.experience_points || 0,
        level: allTimeStats?.level || 1,
      },
      dailyPerformance,
    };
    
    console.log('[Profile Service] Statistics fetched successfully');
    return statistics;
  } catch (error) {
    console.error('[Profile Service] Error fetching statistics:', error);
    throw error;
  }
}

/**
 * Update user statistics
 */
export async function updateProfileStatistics(
  userId: string,
  stats: {
    matchesPlayed?: number;
    matchesWon?: number;
    matchesLost?: number;
    earnings?: number;
    experienceGained?: number;
    currentStreak?: number;
    bestStreak?: number;
  }
): Promise<void> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Updating statistics for user:', userId);
    
    const today = new Date().toISOString().split('T')[0];
    
    // Update or insert today's statistics
    const { error } = await supabase
      .from('profile_statistics')
      .upsert({
        user_id: userId,
        stat_date: today,
        matches_played: stats.matchesPlayed || 0,
        matches_won: stats.matchesWon || 0,
        matches_lost: stats.matchesLost || 0,
        earnings: stats.earnings || 0,
        experience_gained: stats.experienceGained || 0,
        current_streak: stats.currentStreak || 0,
        best_streak: stats.bestStreak || 0,
      }, {
        onConflict: 'user_id,stat_date'
      });
    
    if (error) {
      console.error('[Profile Service] Statistics update error:', error);
      throw new Error('Failed to update statistics');
    }
    
    // Update all-time profile statistics
    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        total_matches: supabase.rpc('increment', { 
          current_value: 'total_matches', 
          increment: stats.matchesPlayed || 0 
        }),
        total_earnings: supabase.rpc('increment', { 
          current_value: 'total_earnings', 
          increment: stats.earnings || 0 
        }),
        experience_points: supabase.rpc('increment', { 
          current_value: 'experience_points', 
          increment: stats.experienceGained || 0 
        }),
        win_rate: (stats.matchesPlayed || 0) > 0 ? ((stats.matchesWon || 0) / (stats.matchesPlayed || 0)) * 100 : 0,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId);
    
    if (profileError) {
      console.error('[Profile Service] Profile update error:', profileError);
      // Don't fail the request if profile update fails
    }
    
    console.log('[Profile Service] Statistics updated successfully');
  } catch (error) {
    console.error('[Profile Service] Error updating statistics:', error);
    throw error;
  }
}

/**
 * Get user achievements
 */
export async function getProfileAchievements(userId: string): Promise<ProfileAchievement[]> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Fetching achievements for user:', userId);
    
    const { data: achievements, error } = await supabase
      .from('profile_achievements')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('[Profile Service] Achievements fetch error:', error);
      throw new Error('Failed to fetch achievements');
    }
    
    const transformedAchievements: ProfileAchievement[] = achievements?.map((achievement: any) => ({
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
    
    console.log('[Profile Service] Achievements fetched successfully');
    return transformedAchievements;
  } catch (error) {
    console.error('[Profile Service] Error fetching achievements:', error);
    throw error;
  }
}

/**
 * Update or unlock achievement
 */
export async function updateProfileAchievement(
  userId: string,
  achievement: {
    achievementId: string;
    title: string;
    description: string;
    iconUrl?: string;
    progress?: number;
    total?: number;
    completed?: boolean;
  }
): Promise<ProfileAchievement> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Updating achievement for user:', userId);
    
    // Update or insert achievement
    const { data: result, error } = await supabase
      .from('profile_achievements')
      .upsert({
        user_id: userId,
        achievement_id: achievement.achievementId,
        title: achievement.title,
        description: achievement.description,
        icon_url: achievement.iconUrl,
        progress: achievement.progress || 0,
        total: achievement.total || 100,
        completed: achievement.completed || false,
        unlocked_at: achievement.completed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id,achievement_id'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Service] Achievement update error:', error);
      throw new Error('Failed to update achievement');
    }
    
    // Award experience points for completing achievements
    if (achievement.completed && (achievement.progress || 0) >= (achievement.total || 100)) {
      const experienceReward = Math.floor((achievement.total || 100) / 10); // 1 XP per 10 progress points
      
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          experience_points: supabase.rpc('increment', { 
            current_value: 'experience_points', 
            increment: experienceReward 
          }),
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId);
      
      if (profileError) {
        console.error('[Profile Service] Experience award error:', profileError);
      } else {
        console.log('[Profile Service] Awarded', experienceReward, 'XP for achievement completion');
      }
    }
    
    const transformedAchievement: ProfileAchievement = {
      id: result.id,
      achievementId: result.achievement_id,
      title: result.title,
      description: result.description,
      iconUrl: result.icon_url,
      completed: result.completed,
      progress: result.progress || 0,
      total: result.total || 100,
      unlockedAt: result.unlocked_at,
      createdAt: result.created_at,
    };
    
    console.log('[Profile Service] Achievement updated successfully');
    return transformedAchievement;
  } catch (error) {
    console.error('[Profile Service] Error updating achievement:', error);
    throw error;
  }
}

/**
 * Get user social links
 */
export async function getProfileSocials(userId: string): Promise<ProfileSocial[]> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Fetching social links for user:', userId);
    
    const { data: socials, error } = await supabase
      .from('profile_socials')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('[Profile Service] Social links fetch error:', error);
      throw new Error('Failed to fetch social links');
    }
    
    const transformedSocials: ProfileSocial[] = socials?.map((social: any) => ({
      id: social.id,
      platform: social.platform,
      url: social.url,
      verified: social.verified,
      createdAt: social.created_at,
    })) || [];
    
    console.log('[Profile Service] Social links fetched successfully');
    return transformedSocials;
  } catch (error) {
    console.error('[Profile Service] Error fetching social links:', error);
    throw error;
  }
}

/**
 * Get user profile settings
 */
export async function getProfileSettings(userId: string): Promise<ProfileSettings> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Fetching settings for user:', userId);
    
    const { data: settings, error } = await supabase
      .from('profile_settings')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Service] Settings fetch error:', error);
      throw new Error('Failed to fetch settings');
    }
    
    // Return default settings if none exist
    const defaultSettings: ProfileSettings = {
      privacy_level: 'public',
      show_online_status: true,
      show_match_history: true,
      show_earnings: true,
      allow_friend_requests: true,
      email_notifications: true,
      push_notifications: true,
    };
    
    const userSettings = settings || defaultSettings;
    
    console.log('[Profile Service] Settings fetched successfully');
    return userSettings;
  } catch (error) {
    console.error('[Profile Service] Error fetching settings:', error);
    throw error;
  }
}

/**
 * Update user profile settings
 */
export async function updateProfileSettings(
  userId: string,
  settings: Partial<ProfileSettings>
): Promise<ProfileSettings> {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Profile Service] Updating settings for user:', userId);
    
    const { data: result, error } = await supabase
      .from('profile_settings')
      .upsert({
        user_id: userId,
        privacy_level: settings.privacy_level || 'public',
        show_online_status: settings.show_online_status !== undefined ? settings.show_online_status : true,
        show_match_history: settings.show_match_history !== undefined ? settings.show_match_history : true,
        show_earnings: settings.show_earnings !== undefined ? settings.show_earnings : true,
        allow_friend_requests: settings.allow_friend_requests !== undefined ? settings.allow_friend_requests : true,
        email_notifications: settings.email_notifications !== undefined ? settings.email_notifications : true,
        push_notifications: settings.push_notifications !== undefined ? settings.push_notifications : true,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Service] Settings update error:', error);
      throw new Error('Failed to update settings');
    }
    
    const updatedSettings: ProfileSettings = {
      privacy_level: result.privacy_level,
      show_online_status: result.show_online_status,
      show_match_history: result.show_match_history,
      show_earnings: result.show_earnings,
      allow_friend_requests: result.allow_friend_requests,
      email_notifications: result.email_notifications,
      push_notifications: result.push_notifications,
    };
    
    console.log('[Profile Service] Settings updated successfully');
    return updatedSettings;
  } catch (error) {
    console.error('[Profile Service] Error updating settings:', error);
    throw error;
  }
}
