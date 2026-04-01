import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { getUserReferralLink } from '@/lib/(app)/referrals/service';

// GET /api/referrals/link - Get user's referral link
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const referralLink = await getUserReferralLink(user.id);

    return NextResponse.json(referralLink);
  } catch (error) {
    console.error('[Referrals API] Error getting referral link:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
