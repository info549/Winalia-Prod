import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/settings/referral - Get user referral code and stats
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Referral API] Getting referral data for user:', user.id);
    
    // Get user's referral code
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('referral_code')
      .eq('user_id', user.id)
      .maybeSingle();
    
    if (profileError) {
      console.error('[Referral API] Profile fetch error:', profileError);
      return NextResponse.json({ error: 'Failed to fetch referral code' }, { status: 500 });
    }
    
    // Get referral statistics
    const { data: referrals, error: referralStatsError } = await supabase
      .from('profiles')
      .select('id, username, created_at')
      .eq('referred_by', profile?.referral_code);
    
    if (referralStatsError) {
      console.error('[Referral API] Referral stats error:', referralStatsError);
      // Don't fail the whole request if stats are missing
    }
    
    const referralData = {
      referralCode: profile?.referral_code || generateReferralCode(user.id),
      referralLink: `${process.env.NEXT_PUBLIC_APP_URL || 'https://winalia.com'}?ref=${profile?.referral_code || generateReferralCode(user.id)}`,
      totalReferrals: referrals?.length || 0,
      recentReferrals: referrals?.slice(0, 5).map(ref => ({
        username: ref.username,
        referredAt: ref.created_at,
      })) || [],
    };
    
    console.log('[Referral API] Referral data retrieved successfully');
    return NextResponse.json(referralData);
  } catch (error) {
    console.error('[Referral API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/settings/referral - Generate new referral code
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Referral API] Generating new referral code for user:', user.id);
    
    const newReferralCode = generateReferralCode(user.id);
    
    // Update user's referral code
    const { data: profile, error } = await supabase
      .from('profiles')
      .upsert({
        user_id: user.id,
        referral_code: newReferralCode,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id'
      })
      .select('referral_code')
      .maybeSingle();
    
    if (error) {
      console.error('[Referral API] Referral code update error:', error);
      return NextResponse.json({ error: 'Failed to update referral code' }, { status: 500 });
    }
    
    const referralData = {
      referralCode: profile?.referral_code || newReferralCode,
      referralLink: `${process.env.NEXT_PUBLIC_APP_URL || 'https://winalia.com'}?ref=${profile?.referral_code || newReferralCode}`,
    };
    
    console.log('[Referral API] New referral code generated successfully');
    return NextResponse.json({ 
      message: 'Referral code updated successfully',
      ...referralData
    });
  } catch (error) {
    console.error('[Referral API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Helper function to generate referral code
function generateReferralCode(userId: string): string {
  const timestamp = Date.now().toString(36);
  const userHash = userId.slice(-6).toUpperCase();
  return `WIN-${userHash}-${timestamp}`.toUpperCase();
}
