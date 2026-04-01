import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { createMatch, CompleteMatchOptions } from '@/lib/(app)/matches/service';

// POST /api/matches/create - Create a new match
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { gameMode, matchType, entryFee, prize, region, platform } = body;

    const result = await createMatch({
      hostId: user.id,
      gameMode,
      matchType,
      entryFee,
      prize,
      region,
      platform,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      matchId: result.matchId 
    });
  } catch (error) {
    console.error('[Matches API] Error creating match:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
