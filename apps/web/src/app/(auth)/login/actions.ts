'use server';

import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function signInWithOAuth(provider: 'discord' | 'google' | 'github') {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    });

    if (error) {
      console.error('[OAuth] Error:', error);
      return { error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error('[OAuth] Unexpected error:', error);
    return { error: 'An unexpected error occurred' };
  }
}

export async function signInWithEmail(email: string, password: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('[Email Sign In] Error:', error);
      return { error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error('[Email Sign In] Unexpected error:', error);
    return { error: 'An unexpected error occurred' };
  }
}

export async function signUpWithEmail(email: string, password: string) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    });

    if (error) {
      console.error('[Email Sign Up] Error:', error);
      return { error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error('[Email Sign Up] Unexpected error:', error);
    return { error: 'An unexpected error occurred' };
  }
}

export async function signOut() {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      console.error('[Sign Out] Error:', error);
      return { error: error.message };
    }

    redirect('/');
  } catch (error) {
    console.error('[Sign Out] Unexpected error:', error);
    return { error: 'An unexpected error occurred' };
  }
}
