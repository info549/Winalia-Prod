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

    const { decoration } = await request.json()

    // Validate decoration (predefined decoration types)
    const validDecorations = [
      'none', 'aurora-orbit', 'ocean-tide', 'sunset-glow', 'forest-aura',
      'crystal-shard', 'lightning-bolt', 'cosmic-ring', 'flame-halo',
      'ice-crown', 'shadow-mantle', 'golden-aura', 'silver-wings'
    ]
    
    if (!validDecorations.includes(decoration)) {
      return NextResponse.json(
        { error: 'Invalid decoration type' },
        { status: 400 }
      )
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        decoration: decoration,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id)

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true, decoration })
  } catch (error) {
    console.error('[Decoration API] Update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
