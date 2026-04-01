import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { completeMatch, getAvailableMatches, joinMatch, acceptMatch } from '@/lib/(app)/matches/service';

// GET /api/matches/available - Get available matches to join
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const gameMode = searchParams.get('gameMode');

    const matches = await getAvailableMatches(user.id, gameMode || undefined);

    return NextResponse.json({ matches });
  } catch (error) {
    console.error('[Matches API] Error getting available matches:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/matches/join - Join a match as opponent
export async function POST(request: Request) {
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

    const match = await joinMatch(matchId, user.id);

    return NextResponse.json({ match });
  } catch (error) {
    console.error('[Matches API] Error joining match:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
