import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getProfileStats } from '@/lib/(app)/stats/service'
import { cookies } from 'next/headers'

export async function GET(
  request: Request,
  { params }: { params: { userId: string } }
) {
  try {
    console.log('[Profile Stats API] Getting stats for user:', params.userId);
    
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { searchParams } = new URL(request.url)
    const include = searchParams.get('include')
    
    const userId = params.userId
    
    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const data: any = {}

    // Always include stats
    const stats = await getProfileStats(userId, cookieStore)
    data.stats = stats
    
    console.log('[Profile Stats API] Stats retrieved successfully');

    return NextResponse.json(data)
  } catch (error) {
    console.error('[Profile Stats API] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
