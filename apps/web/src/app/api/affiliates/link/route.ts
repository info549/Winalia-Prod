import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { getUserAffiliateLink } from '@/lib/(app)/affiliates/service';

// GET /api/affiliates/link - Get user's affiliate link
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const affiliateLink = await getUserAffiliateLink(user.id);

    return NextResponse.json(affiliateLink);
  } catch (error) {
    console.error('[Affiliates API] Error getting affiliate link:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
