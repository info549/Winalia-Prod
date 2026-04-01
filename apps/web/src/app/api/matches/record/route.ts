import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { recordMatchResult, createSimpleMatchRecord } from '@/lib/(app)/matches/service';

// POST /api/matches/record - Record a match result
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

    // Support both detailed and simple recording
    let result;
    if (matchesPlayed !== undefined || matchesWon !== undefined || matchesLost !== undefined) {
      // Detailed recording
      result = await recordMatchResult({
        userId: user.id,
        matchesPlayed,
        matchesWon,
        matchesLost,
        earnings,
        experienceGained,
        currentStreak,
        bestStreak,
      });
    } else {
      // Simple recording (isWin, earnings)
      const { isWin, earnings: simpleEarnings } = body;
      result = await createSimpleMatchRecord(user.id, isWin, simpleEarnings);
    }

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true,
      message: 'Match result recorded successfully'
    });
  } catch (error) {
    console.error('[Matches API] Error recording match result:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
