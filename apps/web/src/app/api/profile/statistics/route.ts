import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/profile/statistics - Get user profile statistics
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Profile Statistics API] Fetching statistics for user:', user.id);
    
    // Get recent statistics (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const { data: recentStats, error: recentError } = await supabase
      .from('profile_statistics')
      .select('*')
      .eq('user_id', user.id)
      .gte('stat_date', thirtyDaysAgo.toISOString().split('T')[0])
      .order('stat_date', { ascending: false });
    
    if (recentError) {
      console.error('[Profile Statistics API] Recent stats error:', recentError);
      return NextResponse.json({ error: 'Failed to fetch recent statistics' }, { status: 500 });
    }
    
    // Get all-time statistics
    const { data: allTimeStats, error: allTimeError } = await supabase
      .from('profiles')
      .select('total_matches, total_earnings, win_rate, experience_points, level')
      .eq('user_id', user.id)
      .maybeSingle();
    
    if (allTimeError) {
      console.error('[Profile Statistics API] All-time stats error:', allTimeError);
      return NextResponse.json({ error: 'Failed to fetch all-time statistics' }, { status: 500 });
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
    
    const statistics = {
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
    
    console.log('[Profile Statistics API] Statistics fetched successfully');
    return NextResponse.json({ statistics });
  } catch (error) {
    console.error('[Profile Statistics API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/profile/statistics - Update user statistics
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
      matchesPlayed, 
      matchesWon, 
      matchesLost, 
      earnings, 
      experienceGained, 
      currentStreak, 
      bestStreak 
    } = body;
    
    console.log('[Profile Statistics API] Updating statistics for user:', user.id);
    
    const today = new Date().toISOString().split('T')[0];
    
    // Update or insert today's statistics
    const { data: stats, error } = await supabase
      .from('profile_statistics')
      .upsert({
        user_id: user.id,
        stat_date: today,
        matches_played: matchesPlayed || 0,
        matches_won: matchesWon || 0,
        matches_lost: matchesLost || 0,
        earnings: earnings || 0,
        experience_gained: experienceGained || 0,
        current_streak: currentStreak || 0,
        best_streak: bestStreak || 0,
      }, {
        onConflict: 'user_id,stat_date'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Statistics API] Statistics update error:', error);
      return NextResponse.json({ error: 'Failed to update statistics' }, { status: 500 });
    }
    
    // Update all-time profile statistics
    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        total_matches: supabase.rpc('increment', { 
          current_value: 'total_matches', 
          increment: matchesPlayed || 0 
        }),
        total_earnings: supabase.rpc('increment', { 
          current_value: 'total_earnings', 
          increment: earnings || 0 
        }),
        experience_points: supabase.rpc('increment', { 
          current_value: 'experience_points', 
          increment: experienceGained || 0 
        }),
        win_rate: matchesPlayed > 0 ? ((matchesWon || 0) / matchesPlayed) * 100 : 0,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id);
    
    if (profileError) {
      console.error('[Profile Statistics API] Profile update error:', profileError);
      // Don't fail the request if profile update fails
    }
    
    console.log('[Profile Statistics API] Statistics updated successfully');
    return NextResponse.json({ statistics: stats });
  } catch (error) {
    console.error('[Profile Statistics API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
