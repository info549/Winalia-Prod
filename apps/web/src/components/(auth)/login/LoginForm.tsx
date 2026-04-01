'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { fadeUp, staggerContainer } from '@/components/shared/AnimationConfig';
import AuthInput from '../shared/AuthInput';
import SocialButtons from '../shared/SocialButtons';

const initialValues = {
  email: '',
  password: '',
  rememberMe: 'false',
};

interface LoginFormProps {
  redirectUrl?: string | null;
} 

export default function LoginForm({ redirectUrl }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const message = searchParams.get('message');
  const provider = searchParams.get('provider');
  
  const [values, setValues] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loginMode, setLoginMode] = useState<'password' | 'magic'>('password');
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [wasAlreadyLoggedIn, setWasAlreadyLoggedIn] = useState(false);

  // Check if user was already logged in before sending magic link
  useEffect(() => {
    const checkInitialAuth = async () => {
      try {
        const response = await fetch('/api/auth/session');
        const data = await response.json();
        setWasAlreadyLoggedIn(!!data.user);
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };
    checkInitialAuth();
  }, []);

  // Poll for auth status when waiting for magic link
  useEffect(() => {
    if (!magicLinkSent) return;

    // Listen for magic link success from other tab
    const handleMagicLinkSuccess = () => {
      router.push('/dashboard');
    };

    // BroadcastChannel listener
    let channel: BroadcastChannel | null = null;
    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel('winalia-magic-link');
      channel.addEventListener('message', (event) => {
        if (event.data?.type === 'MAGIC_LINK_SUCCESS') {
          handleMagicLinkSuccess();
        }
      });
    }

    // Storage event listener (fallback)
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'winalia_magic_link_success') {
        handleMagicLinkSuccess();
      }
    };
    window.addEventListener('storage', handleStorage);

    // Check if already logged in (in case storage event was missed)
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/session');
        const data = await response.json();
        if (data.user && !wasAlreadyLoggedIn) {
          router.push('/dashboard');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };

    const interval = setInterval(checkAuth, 2000);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorage);
      channel?.close();
    };
  }, [magicLinkSent, router, wasAlreadyLoggedIn]);

  const validate = (values: typeof initialValues) => {
    const newErrors: Record<string, string> = {};
    if (!values.email) {
      newErrors.email = 'Email is required';
    }
    if (!values.password) {
      newErrors.password = 'Password is required';
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      // Call server-side API for authentication
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        setSubmitError(data.error || 'Login failed');
        return;
      }
      
      console.log('Login successful:', data);
      
      // Server sets cookies, now redirect to dashboard
      window.location.href = redirectUrl || '/dashboard';
      
    } catch (error) {
      console.error('Login error:', error);
      setSubmitError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    try {
      // TODO: Implement OAuth via server API
      setSubmitError('OAuth login not implemented yet');
      setIsSubmitting(false);
    } catch (error) {
      console.error('Google login error:', error);
      setSubmitError('Failed to initiate Google login');
      setIsSubmitting(false);
    }
  };

  const handleDiscordLogin = async () => {
    setIsSubmitting(true);
    try {
      // TODO: Implement OAuth via server API
      setSubmitError('OAuth login not implemented yet');
      setIsSubmitting(false);
    } catch (error) {
      console.error('Discord login error:', error);
      setSubmitError('Failed to initiate Discord login');
      setIsSubmitting(false);
    }
  };

  const handleMagicLinkRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.email) {
      setErrors({ email: 'Email is required' });
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      // TODO: Implement magic link via server API
      setSubmitError('Magic link not implemented yet');
    } catch (error) {
      console.error('Magic link error:', error);
      setSubmitError('Failed to send magic link');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {message === 'account_exists' && (
        <div className="mb-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 text-center">
          <p className="text-sm font-semibold text-gray-900">
            Welcome back!
          </p>
          <p className="text-sm text-gray-600 mt-1">
            You already have a Winalia account connected to your{' '}
            {provider === 'google' ? 'Google' : 
             provider === 'discord' ? 'Discord' : 'social'}{' '}
            account. Sign in below to continue.
          </p>
        </div>
      )}

      {magicLinkSent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4 py-4"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <Mail className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">Check your email</h3>
          <p className="text-sm text-gray-600">
            We&apos;ve sent a magic link to <strong>{values.email}</strong>
          </p>
          <button
            type="button"
            onClick={() => {
              setMagicLinkSent(false);
              setLoginMode('password');
            }}
            className="text-sm font-semibold text-winalia-violet hover:text-winalia-rose"
          >
            Back to sign in
          </button>
        </motion.div>
      ) : (
        <>
          {loginMode === 'magic' ? (
            <motion.form variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5" onSubmit={handleMagicLinkRequest}>
              <motion.div variants={fadeUp}>
                <AuthInput
                  id="email"
                  label="Email address"
                  type="email"
                  icon={Mail}
                  placeholder="your.email@example.com"
                  error={errors.email}
                  value={values.email}
                  onChange={handleChange('email')}
                />
              </motion.div>

              {submitError && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-red-600"
                >
                  {submitError}
                </motion.p>
              )}

              <motion.div variants={fadeUp}>
                <AnimatedGradientButton
                  type="submit"
                  fullWidth
                  className="mt-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send magic link'}
                </AnimatedGradientButton>
              </motion.div>

              <motion.div variants={fadeUp} className="text-center">
                <button
                  type="button"
                  onClick={() => setLoginMode('password')}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:border-gray-300"
                >
                  Sign in with password instead
                </button>
              </motion.div>

              {/* Social Login Options */}
              <motion.div variants={fadeUp}>
                <SocialButtons
                  onGoogleClick={handleGoogleLogin}
                  onDiscordClick={handleDiscordLogin}
                  isLoading={isSubmitting}
                />
              </motion.div>
            </motion.form>
          ) : (
            <motion.form variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5" onSubmit={handleSubmit}>
              <motion.div variants={fadeUp}>
                <AuthInput
                  id="email"
                  label="Email or username"
                  type="email"
                  icon={Mail}
                  placeholder="your.email@example.com"
                  error={errors.email}
                  value={values.email}
                  onChange={handleChange('email')}
                />
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-2">
                <AuthInput
                  id="password"
                  label="Password"
                  type="password"
                  icon={Lock}
                  placeholder="Enter your password"
                  error={errors.password}
                  value={values.password}
                  onChange={handleChange('password')}
                />
                <div className="flex items-center justify-between text-xs text-winalia-violet sm:text-sm">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      checked={values.rememberMe === 'true'}
                      onChange={(e) => {
                        setValues(prev => ({ ...prev, rememberMe: e.target.checked.toString() }));
                      }}
                      className="rounded border-gray-300 text-winalia-violet focus:ring-winalia-violet"
                    />
                    <span>Remember me</span>
                  </label>
                  <Link href="/forgot-password" className="font-semibold hover:text-winalia-rose">
                    Forgot password?
                  </Link>
                </div>
              </motion.div>

              {submitError && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-red-600"
                >
                  {submitError}
                </motion.p>
              )}

              <motion.div variants={fadeUp}>
                <AnimatedGradientButton
                  type="submit"
                  fullWidth
                  className="mt-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Signing in...' : 'Continue'}
                </AnimatedGradientButton>
              </motion.div>

              <motion.div variants={fadeUp} className="text-center">
                <button
                  type="button"
                  onClick={() => setLoginMode('magic')}
                  className="w-full rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-semibold text-purple-700 shadow-sm transition-all hover:bg-purple-100 hover:border-purple-300"
                >
                  Sign in with magic link
                </button>
              </motion.div>

              {/* Social Login Options */}
              <motion.div variants={fadeUp}>
                <SocialButtons
                  onGoogleClick={handleGoogleLogin}
                  onDiscordClick={handleDiscordLogin}
                  isLoading={isSubmitting}
                />
              </motion.div>
            </motion.form>
          )}

          <motion.p variants={fadeUp} className="pt-2 text-center text-xs text-gray-500 sm:text-[13px]">
            No account?{' '}
            <Link href="/signup" className="font-semibold text-winalia-violet hover:text-winalia-rose">
              Register an account
            </Link>
          </motion.p>
        </>
      )}
    </>
  );
}