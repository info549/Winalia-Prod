import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { updateMatchStats } from '@/lib/(app)/stats/service'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    console.log('[Stats Update API] Processing match stats update...');
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      console.log('[Stats Update API] No user found');
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { matchResult, kills, earnings, experienceGained } = await request.json()

    // Validate required fields
    if (!matchResult || !['win', 'loss'].includes(matchResult)) {
      return NextResponse.json(
        { error: 'Invalid match result. Must be "win" or "loss"' },
        { status: 400 }
      )
    }

    if (typeof kills !== 'number' || kills < 0) {
      return NextResponse.json(
        { error: 'Invalid kills value' },
        { status: 400 }
      )
    }

    if (typeof earnings !== 'number' || earnings < 0) {
      return NextResponse.json(
        { error: 'Invalid earnings value' },
        { status: 400 }
      )
    }

    if (typeof experienceGained !== 'number' || experienceGained < 0) {
      return NextResponse.json(
        { error: 'Invalid experience gained value' },
        { status: 400 }
      )
    }

    console.log('[Stats Update API] Updating stats:', {
      userId: user.id,
      matchResult,
      kills,
      earnings,
      experienceGained
    });

    const result = await updateMatchStats(
      user.id,
      matchResult,
      kills,
      earnings,
      experienceGained,
      cookieStore
    );

    if (!result.success) {
      console.error('[Stats Update API] Update failed:', result.error);
      return NextResponse.json(
        { error: result.error || 'Failed to update stats' },
        { status: 500 }
      )
    }

    console.log('[Stats Update API] Stats updated successfully');
    
    return NextResponse.json({
      success: true,
      message: 'Stats updated successfully',
      data: {
        matchResult,
        kills,
        earnings,
        experienceGained
      }
    });
  } catch (error) {
    console.error('[Stats Update API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
