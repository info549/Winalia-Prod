'use server'

import { createClient } from '@/lib/supabase/server'
import { forgotPasswordSchema, resetPasswordSchema } from '@/lib/validation/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function resetPasswordRequest(formData: FormData) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  
  // Validate
  const rawData = { email: formData.get('email') }
  const validation = forgotPasswordSchema.safeParse(rawData)
  if (!validation.success) {
    return { error: 'Invalid email address' }
  }
  
  const { error } = await supabase.auth.resetPasswordForEmail(validation.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/reset-password`,
  })
  
  if (error) {
    return { error: error.message }
  }
  
  return { success: true, message: 'Password reset instructions sent to your email' }
}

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
