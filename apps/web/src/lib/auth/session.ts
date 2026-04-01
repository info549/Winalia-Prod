import { createClient } from '@/lib/supabase/server'
import { cache } from 'react'
import { cookies } from 'next/headers'

export const getCurrentUser = cache(async () => {
  const cookieStore = await cookies()
  const supabase = await createClient(cookieStore)
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return null
  }
  
  return user
})

export const requireAuth = async () => {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

export const getUserProfile = cache(async () => {
  const cookieStore = await cookies()
  const supabase = await createClient(cookieStore)
  const user = await requireAuth()
  
  const { data: profile } = await supabase
    .from('profiles')
    .select('*, wallets(*)')
    .eq('id', user.id)
    .single()
  
  return profile
})
