import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// GET /api/profile/socials - Get user social links
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Profile Socials API] Fetching social links for user:', user.id);
    
    const { data: socials, error } = await supabase
      .from('profile_socials')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('[Profile Socials API] Social links fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch social links' }, { status: 500 });
    }
    
    const transformedSocials = socials?.map((social: any) => ({
      id: social.id,
      platform: social.platform,
      url: social.url,
      verified: social.verified,
      createdAt: social.created_at,
    })) || [];
    
    console.log('[Profile Socials API] Social links fetched successfully');
    return NextResponse.json({ socials: transformedSocials });
  } catch (error) {
    console.error('[Profile Socials API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/profile/socials - Add social link
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { platform, url } = body;
    
    if (!platform || !url) {
      return NextResponse.json({ error: 'Platform and URL are required' }, { status: 400 });
    }
    
    console.log('[Profile Socials API] Adding social link for user:', user.id);
    
    const { data: social, error } = await supabase
      .from('profile_socials')
      .insert({
        user_id: user.id,
        platform: platform.toLowerCase(),
        url: url,
        verified: false, // Default to unverified
      })
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Socials API] Social link creation error:', error);
      return NextResponse.json({ error: 'Failed to add social link' }, { status: 500 });
    }
    
    console.log('[Profile Socials API] Social link added successfully');
    return NextResponse.json({ social });
  } catch (error) {
    console.error('[Profile Socials API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/profile/socials - Update social link
export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { id, platform, url, verified } = body;
    
    if (!id) {
      return NextResponse.json({ error: 'Social link ID is required' }, { status: 400 });
    }
    
    console.log('[Profile Socials API] Updating social link:', id);
    
    const { data: social, error } = await supabase
      .from('profile_socials')
      .update({
        platform: platform ? platform.toLowerCase() : undefined,
        url: url,
        verified: verified,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .maybeSingle();
    
    if (error) {
      console.error('[Profile Socials API] Social link update error:', error);
      return NextResponse.json({ error: 'Failed to update social link' }, { status: 500 });
    }
    
    if (!social) {
      return NextResponse.json({ error: 'Social link not found' }, { status: 404 });
    }
    
    console.log('[Profile Socials API] Social link updated successfully');
    return NextResponse.json({ social });
  } catch (error) {
    console.error('[Profile Socials API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/profile/socials - Delete social link
export async function DELETE(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Social link ID is required' }, { status: 400 });
    }
    
    console.log('[Profile Socials API] Deleting social link:', id);
    
    const { error } = await supabase
      .from('profile_socials')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);
    
    if (error) {
      console.error('[Profile Socials API] Social link deletion error:', error);
      return NextResponse.json({ error: 'Failed to delete social link' }, { status: 500 });
    }
    
    console.log('[Profile Socials API] Social link deleted successfully');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Profile Socials API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
