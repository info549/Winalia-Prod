'use server'

import { createClient } from '@/lib/supabase/server'
import { resetPasswordSchema } from '@/lib/validation/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function updatePassword(formData: FormData) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  
  const rawData = { password: formData.get('password') }
  const validation = resetPasswordSchema.safeParse(rawData)
  if (!validation.success) {
    return { error: 'Password must be at least 8 characters' }
  }
  
  const { error } = await supabase.auth.updateUser({
    password: validation.data.password,
  })
  
  if (error) {
    return { error: error.message }
  }
  
  redirect('/dashboard')
}
