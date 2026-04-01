import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { completeMatch, acceptMatch } from '@/lib/(app)/matches/service';

// POST /api/matches/complete - Complete a match with results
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
      matchId, 
      result, 
      winnerId, 
      hostKills, 
      opponentKills, 
      hostPlacement, 
      opponentPlacement, 
      hostEarnings, 
      opponentEarnings, 
      hostXp, 
      opponentXp, 
      durationSeconds 
    } = body;

    if (!matchId || !result) {
      return NextResponse.json({ error: 'Match ID and result are required' }, { status: 400 });
    }

    const matchResult = await completeMatch({
      matchId,
      result,
      winnerId,
      hostKills,
      opponentKills,
      hostPlacement,
      opponentPlacement,
      hostEarnings,
      opponentEarnings,
      hostXp,
      opponentXp,
      durationSeconds,
    });

    if (!matchResult.success) {
      return NextResponse.json({ error: matchResult.error }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Matches API] Error completing match:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/matches/accept - Accept a match
export async function PATCH(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { matchId } = body;

    if (!matchId) {
      return NextResponse.json({ error: 'Match ID is required' }, { status: 400 });
    }

    const match = await acceptMatch(matchId, user.id);

    return NextResponse.json({ match });
  } catch (error) {
    console.error('[Matches API] Error accepting match:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
