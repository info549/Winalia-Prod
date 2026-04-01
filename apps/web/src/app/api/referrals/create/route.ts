import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { createReferral } from '@/lib/(app)/referrals/service';

// POST /api/referrals/create - Create a new referral
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { referrerCode } = body;

    if (!referrerCode) {
      return NextResponse.json({ error: 'Referrer code is required' }, { status: 400 });
    }

    const result = await createReferral({
      referrerCode,
      referredId: user.id,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      referralId: result.referralId 
    });
  } catch (error) {
    console.error('[Referrals API] Error creating referral:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
