import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  try {
    // Test if the route is being reached
    console.log('[Account Settings API] Route reached successfully');
    
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    console.log('[Account Settings API] Supabase client created');
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    console.log('[Account Settings API] Auth check completed');
    
    if (authError || !user) {
      console.error('[Account Settings API] Auth error:', authError);
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Account Settings API] Fetching account data for user:', user.id);
    console.log('[Account Settings API] User email:', user.email);
    
    // Get user profile data from database (if exists)
    let profile = null;
    try {
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (!profileError) {
        profile = profileData;
        console.log('[Account Settings API] Profile data found:', profile);
      } else {
        console.log('[Account Settings API] Profile table not found or error:', profileError.message);
      }
    } catch (error) {
      console.log('[Account Settings API] Profile fetch failed, using auth data:', error);
    }
    
    // Get user statistics (if table exists)
    let statistics = null;
    try {
      const { data: statsData, error: statsError } = await supabase
        .from('profile_statistics')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (!statsError) {
        statistics = statsData;
        console.log('[Account Settings API] Statistics data found:', statistics);
      } else {
        console.log('[Account Settings API] Statistics table not found or error:', statsError.message);
      }
    } catch (error) {
      console.log('[Account Settings API] Statistics fetch failed, using defaults:', error);
    }
    
    // Get user's premium subscription (if table exists)
    let subscription = null;
    try {
      const { data: subData, error: subError } = await supabase
        .from('user_subscriptions')
        .select(`
          *,
          premium_plans (
            name
          )
        `)
        .eq('user_id', user.id)
        .eq('status', 'active')
        .maybeSingle();
      
      if (!subError) {
        subscription = subData;
        console.log('[Account Settings API] Subscription data found:', subscription);
      } else {
        console.log('[Account Settings API] Subscription table not found or error:', subError.message);
      }
    } catch (error) {
      console.log('[Account Settings API] Subscription fetch failed, using defaults:', error);
    }
    
    // Get user's referral code (if table exists)
    let referralData = null;
    try {
      const { data: refData, error: referralError } = await supabase
        .from('profiles')
        .select('referral_code')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (!referralError) {
        referralData = refData;
        console.log('[Account Settings API] Referral data found:', referralData);
      } else {
        console.log('[Account Settings API] Referral fetch failed, generating default:', referralError.message);
      }
    } catch (error) {
      console.log('[Account Settings API] Referral fetch failed, generating default:', error);
    }
    
    // Build account data using real auth data as base
    const accountData = {
      // Use real auth data
      username: profile?.username || user.user_metadata?.username || user.email?.split('@')[0] || 'Player',
      email: user.email || 'player@example.com',
      emailVerified: user.email_confirmed_at !== null,
      
      // Use profile data if available, otherwise defaults
      legalName: profile?.legal_name || user.user_metadata?.full_name || 'Player One',
      country: profile?.country || user.user_metadata?.country || 'Unknown',
      memberSince: profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 
                  user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A',
      
      // Use statistics if available, otherwise defaults
      matchesPlayed: statistics?.matches_played || 0,
      winRate: (() => {
        const matchesPlayed = statistics?.matches_played || 0;
        const matchesWon = statistics?.matches_won || 0;
        return matchesPlayed > 0 ? Math.round((matchesWon / matchesPlayed) * 100) : 0;
      })(),
      
      // Use referral data if available, otherwise generate
      referralCode: referralData?.referral_code || generateReferralCode(user.id),
      
      // Use subscription data if available, otherwise defaults
      currentPlan: subscription?.plan_id || 'free',
      planName: subscription?.premium_plans?.name || 'Free Plan',
    };
    
    console.log('[Account Settings API] Final account data:', accountData);
    console.log('[Account Settings API] Account data fetched successfully');
    return NextResponse.json({ account: accountData });
  } catch (error) {
    console.error('[Account Settings API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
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

// PUT /api/settings/account - Update user account settings
export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { legalName, country } = body;
    
    console.log('[Account Settings API] Updating account data for user:', user.id);
    
    // Update profile data
    const { data: profile, error } = await supabase
      .from('profiles')
      .upsert({
        user_id: user.id,
        legal_name: legalName,
        country: country,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id'
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Account Settings API] Profile update error:', error);
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
    
    console.log('[Account Settings API] Account data updated successfully');
    return NextResponse.json({ 
      message: 'Account settings updated successfully',
      profile: {
        legalName: profile.legal_name,
        country: profile.country,
      }
    });
  } catch (error) {
    console.error('[Account Settings API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
