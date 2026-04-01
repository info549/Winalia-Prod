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

    const { nameColor } = await request.json()

    // Validate color format (hex code or predefined color)
    const validColors = [
      'default', 'red', 'blue', 'green', 'yellow', 'purple', 'pink', 'orange',
      'cyan', 'lime', 'indigo', 'violet', 'amber', 'emerald', 'rose', 'sky'
    ]
    
    if (!validColors.includes(nameColor) && !/^#[0-9A-F]{6}$/i.test(nameColor)) {
      return NextResponse.json(
        { error: 'Invalid color format' },
        { status: 400 }
      )
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        name_color: nameColor,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id)

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true, nameColor })
  } catch (error) {
    console.error('[Name Color API] Update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
