import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { sendGift } from '@/lib/(app)/shop/service';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { itemId, recipient } = body;

    if (!itemId || !recipient) {
      return Response.json({ error: 'Item ID and recipient are required' }, { status: 400 });
    }

    const result = await sendGift(itemId, recipient);
    return Response.json(result);
  } catch (error) {
    console.error('[Shop Gift API] Error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
