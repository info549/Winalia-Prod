import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { trackAffiliateClick } from '@/lib/(app)/affiliates/service';

// POST /api/affiliates/track - Track an affiliate click
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { affiliateCode, ipAddress, userAgent, referrerUrl, landingPage } = body;

    if (!affiliateCode) {
      return NextResponse.json({ error: 'Affiliate code is required' }, { status: 400 });
    }

    const result = await trackAffiliateClick({
      affiliateCode,
      ipAddress,
      userAgent,
      referrerUrl,
      landingPage,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      clickId: result.clickId 
    });
  } catch (error) {
    console.error('[Affiliates API] Error tracking click:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
