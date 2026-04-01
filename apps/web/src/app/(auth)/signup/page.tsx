'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/(auth)';
import { fadeUp } from '@/components/shared/AnimationConfig';
import LoadingSpinner from '@/components/(auth)/shared/LoadingSpinner';
import { createClient } from '@/lib/supabase/client';

const SIGNUP_EVENTS = {
  SIGNUP_METHOD_SELECTED: 'signup_method_selected',
  OAUTH_STARTED: 'oauth_started',
  OAUTH_FAILED: 'oauth_failed',
} as const;

const SignupAnalytics = {
  track: (event: string, data?: any) => {
    console.log('Analytics track:', event, data);
  },
  page: (page: string) => {
    console.log('Analytics page:', page);
  },
};

function SignUpContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [oauthError, setOauthError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    SignupAnalytics.page('/signup');
    
    const checkUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('onboarding_completed')
          .eq('id', user.id)
          .maybeSingle();
        
        if (profile?.onboarding_completed) {
          window.location.href = '/dashboard';
          return;
        }
        window.location.href = '/onboarding/profile';
        return;
      }
      
      setIsReady(true);
    };
    
    checkUser();
  }, []);

  const handleGoogleSignup = async () => {
    setOauthError(null);
    setIsLoading(true);
    SignupAnalytics.track(SIGNUP_EVENTS.SIGNUP_METHOD_SELECTED, { method: 'google' });
    SignupAnalytics.track(SIGNUP_EVENTS.OAUTH_STARTED, { provider: 'google' });
    
    const { signInWithOAuth } = await import('@/app/(auth)/login/actions');
    const result = await signInWithOAuth('google');
    
    if (result?.error) {
      SignupAnalytics.track(SIGNUP_EVENTS.OAUTH_FAILED, { provider: 'google', error: result.error });
      setIsLoading(false);
      setOauthError(result.error || 'Unable to start Google signup.');
    }
  };

  const handleDiscordSignup = async () => {
    setOauthError(null);
    setIsLoading(true);
    SignupAnalytics.track(SIGNUP_EVENTS.SIGNUP_METHOD_SELECTED, { method: 'discord' });
    SignupAnalytics.track(SIGNUP_EVENTS.OAUTH_STARTED, { provider: 'discord' });
    
    const { signInWithOAuth } = await import('@/app/(auth)/login/actions');
    const result = await signInWithOAuth('discord');
    
    if (result?.error) {
      SignupAnalytics.track(SIGNUP_EVENTS.OAUTH_FAILED, { provider: 'discord', error: result.error });
      setIsLoading(false);
      setOauthError(result.error || 'Unable to start Discord signup.');
    }
  };

  const handleContinueWithEmail = async () => {
    SignupAnalytics.track(SIGNUP_EVENTS.SIGNUP_METHOD_SELECTED, { method: 'email' });
    window.location.href = '/onboarding/profile';
  };

  if (!isReady) {
    return (
      <AuthLayout showSideImage sideImageSrc="/winalia-main-9.16.png">
        <div className="flex h-full items-center justify-center">
          <LoadingSpinner message="Preparing your signup..." />
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout showSideImage sideImageSrc="/winalia-main-9.16.png">
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6 py-8">
        {isLoading && (
          <LoadingSpinner overlay={true} message="Waiting for authentication..." />
        )}
        
        {oauthError && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md">
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600 text-center">
              {oauthError}
            </div>
          </div>
        )}
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-6"
        >
          <motion.div variants={fadeUp} className="text-center">
            <Link href="/" className="inline-block">
              <Image src="/Logo/SVG/Logo icône/Logo icône couleur.svg" alt="Winalia" width={48} height={48} className="mx-auto mb-4" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
            <p className="text-gray-600">Start your competitive gaming journey</p>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white px-4 py-3 font-semibold text-gray-700 transition-all hover:border-purple-200 hover:text-gray-900 hover:shadow-sm disabled:opacity-50"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <button
              type="button"
              onClick={handleDiscordSignup}
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white px-4 py-3 font-semibold text-gray-700 transition-all hover:border-purple-200 hover:text-gray-900 hover:shadow-sm disabled:opacity-50"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#5865F2">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c1.2-.63 2.3-1.4 3.287-2.308a.077.077 0 0 0-.004-.117 13.87 13.87 0 0 1-1.872-2.914.078.078 0 0 1 .046-.107 19.8 19.8 0 0 0 2.615-.996.074.074 0 0 1 .081.032 19.745 19.745 0 0 0 2.615.996.077.077 0 0 1 .032.107 13.85 13.85 0 0 1-1.873 2.913.077.077 0 0 1-.004.118c.986.868 2.088 1.677 3.286 2.308a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.029.077.077 0 0 0 .032-.054c.465-4.94-.5-9.433-2.654-13.69a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.176 2.42 0 1.333-.966 2.418-2.176 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.176 2.42 0 1.333-.966 2.418-2.176 2.418z"/>
              </svg>
              Continue with Discord
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="h-px w-full bg-purple-100" />
            </div>
            <div className="relative flex justify-center text-xs text-gray-500">
              <span className="bg-white px-4">Or</span>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <button
              type="button"
              onClick={handleContinueWithEmail}
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-purple-100 bg-white px-4 py-3 font-semibold text-gray-700 transition-all hover:border-purple-200 hover:text-gray-900 hover:shadow-sm disabled:opacity-50"
            >
              Continue with email
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-winalia-violet hover:text-winalia-violet/80">
                Sign in
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </AuthLayout>
  );
}

export default function SignUpPage() {
  return (
    <Suspense fallback={
      <AuthLayout showSideImage sideImageSrc="/winalia-main-9.16.png">
        <div className="flex h-full items-center justify-center">
          <LoadingSpinner message="Loading..." />
        </div>
      </AuthLayout>
    }>
      <SignUpContent />
    </Suspense>
  );
}
