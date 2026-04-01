import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { createAffiliateReferral, updateAffiliateReferralMilestone } from '@/lib/(app)/affiliates/service';

// POST /api/affiliates/referral - Create an affiliate referral
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { affiliateCode, ipAddress, userAgent } = body;

    if (!affiliateCode) {
      return NextResponse.json({ error: 'Affiliate code is required' }, { status: 400 });
    }

    const result = await createAffiliateReferral({
      affiliateCode,
      referredUserId: user.id,
      ipAddress,
      userAgent,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      referralId: result.referralId 
    });
  } catch (error) {
    console.error('[Affiliates API] Error creating referral:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH /api/affiliates/referral - Update referral milestone
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { referralId, milestone } = body;

    if (!referralId || !milestone) {
      return NextResponse.json({ error: 'Referral ID and milestone are required' }, { status: 400 });
    }

    if (!['first_deposit', 'first_bet'].includes(milestone)) {
      return NextResponse.json({ error: 'Invalid milestone' }, { status: 400 });
    }

    const result = await updateAffiliateReferralMilestone({
      referralId,
      milestone,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Affiliates API] Error updating milestone:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
