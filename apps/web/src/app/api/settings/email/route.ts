import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

// POST /api/settings/email - Change user email
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();
    const { email, resend = false } = body;
    
    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    console.log('[Email Settings API] Processing email change for user:', user.id);
    
    if (resend) {
      // Resend verification email for existing email change request
      try {
        const { error } = await supabase.auth.resend({
          type: 'email_change',
          email: email,
        });
        
        if (error) {
          console.error('[Email Settings API] Resend error:', error);
          return NextResponse.json({ error: 'Failed to resend verification email' }, { status: 500 });
        }
        
        console.log('[Email Settings API] Verification email resent successfully');
        return NextResponse.json({ message: 'Verification email resent successfully' });
      } catch (error) {
        console.error('[Email Settings API] Resend failed:', error);
        return NextResponse.json({ error: 'Failed to resend verification email' }, { status: 500 });
      }
    } else {
      // Initiate email change
      try {
        const { error } = await supabase.auth.updateUser({
          email: email,
        });
        
        if (error) {
          console.error('[Email Settings API] Email change error:', error);
          return NextResponse.json({ error: 'Failed to update email' }, { status: 500 });
        }
        
        console.log('[Email Settings API] Email change initiated successfully');
        return NextResponse.json({ message: 'Verification email sent successfully' });
      } catch (error) {
        console.error('[Email Settings API] Email change failed:', error);
        return NextResponse.json({ error: 'Failed to update email' }, { status: 500 });
      }
    }
  } catch (error) {
    console.error('[Email Settings API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET /api/settings/email - Get email verification status
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    console.log('[Email Settings API] Getting email status for user:', user.id);
    
    const emailStatus = {
      email: user.email,
      verified: user.email_confirmed_at !== null,
      confirmedAt: user.email_confirmed_at,
    };
    
    console.log('[Email Settings API] Email status retrieved successfully');
    return NextResponse.json({ emailStatus });
  } catch (error) {
    console.error('[Email Settings API] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
