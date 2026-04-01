import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // This would integrate with Epic Games API for verification
    // For now, we'll simulate verification
    const { epicUsername, verificationCode } = await request.json()

    if (!epicUsername || !verificationCode) {
      return NextResponse.json(
        { error: 'Epic username and verification code required' },
        { status: 400 }
      )
    }

    // Simulate verification (in real implementation, this would call Epic Games API)
    const isValidCode = verificationCode.length === 6 && /^\d{6}$/.test(verificationCode)
    
    if (!isValidCode) {
      return NextResponse.json(
        { error: 'Invalid verification code' },
        { status: 400 }
      )
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        epic_verified: true,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id)
      .eq('epic_username', epicUsername)

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true, verified: true })
  } catch (error) {
    console.error('[Epic Games API] Verify error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
