import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { purchaseBattlePass } from '@/lib/(app)/battle-pass/service';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { price } = body;

    if (!price || typeof price !== 'number') {
      return Response.json({ error: 'Valid price is required' }, { status: 400 });
    }

    const result = await purchaseBattlePass(supabase, user.id, price);
    return Response.json(result);
  } catch (error) {
    console.error('[Battle Pass Purchase API] Error:', error);
    return Response.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
