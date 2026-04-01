import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function PUT(request: Request) {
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

    const { epicUsername } = await request.json()

    // Validate Epic Games username (alphanumeric, 3-16 chars)
    if (!/^[a-zA-Z0-9]{3,16}$/.test(epicUsername)) {
      return NextResponse.json(
        { error: 'Invalid Epic Games username format' },
        { status: 400 }
      )
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        epic_username: epicUsername,
        epic_verified: false, // Reset verification when username changes
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id)

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true, epicUsername, verified: false })
  } catch (error) {
    console.error('[Epic Games API] Update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE() {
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

    const { error } = await supabase
      .from('profiles')
      .update({
        epic_username: null,
        epic_verified: false,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id)

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Epic Games API] Delete error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
