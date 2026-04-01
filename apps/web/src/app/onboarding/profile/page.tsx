'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, ArrowRight, Loader2, Mail, Lock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AuthLayout } from '@/components/(auth)';
import AuthInput from '@/components/(auth)/shared/AuthInput';
import { fadeUp } from '@/components/shared/AnimationConfig';
import { saveProfile, skipToDashboard } from '../actions';
import { createClient } from '@/lib/supabase/client';

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    displayName: '',
    dateOfBirth: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isVerificationSent, setIsVerificationSent] = useState(false);

  // Check auth status and load OAuth data on mount
  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // User is already authenticated (OAuth)
        setIsAuthenticated(true);
        
        // Try to load OAuth data from localStorage
        const savedState = localStorage.getItem('winalia_onboarding_state');
        if (savedState) {
          try {
            const parsed = JSON.parse(savedState);
            if (parsed.data?.initialSocialProvider) {
              setFormData(prev => ({
                ...prev,
                email: user.email || '',
                username: parsed.data.username || '',
                displayName: parsed.data.displayName || '',
                dateOfBirth: '',
              }));
            }
          } catch {
            // ignore
          }
        }
      }
      
      setIsLoading(false);
    };
    
    checkAuth();
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    // Email and password only required for non-authenticated users
    if (!isAuthenticated) {
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!formData.email.includes('@')) newErrors.email = 'Please enter a valid email';
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';
    if (!formData.displayName.trim()) newErrors.displayName = 'Display name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      if (age < 13) newErrors.dateOfBirth = 'You must be at least 13 years old';
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ 
      email: true, 
      password: true, 
      username: true, 
      displayName: true, 
      dateOfBirth: true 
    });
    
    if (Object.keys(validationErrors).length > 0) return;

    setIsSaving(true);
    
    // If not authenticated, sign up first
    if (!isAuthenticated) {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            username: formData.username,
            display_name: formData.displayName,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        }
      });
      
      if (authError) {
        setIsSaving(false);
        setErrors({ submit: authError.message });
        return;
      }
      
      // Check if email confirmation is required
      if (data.user && data.user.identities && data.user.identities.length === 0) {
        // User exists but needs to confirm email - this shouldn't happen with auto-confirm
        setIsSaving(false);
        setIsVerificationSent(true);
        return;
      }
      
      // If no confirmation required (auto-confirm), user is now authenticated
      // Save profile data immediately
      const form = new FormData();
      form.append('username', formData.username);
      form.append('display_name', formData.displayName);
      form.append('date_of_birth', formData.dateOfBirth);
      
      const result = await saveProfile(form);
      
      setIsSaving(false);
      
      if (result?.error) {
        setErrors({ submit: result.error });
        return;
      }
      
      // Clear saved state and continue
      localStorage.removeItem('winalia_onboarding_state');
      window.location.href = '/onboarding/identity';
      return;
    }
    
    // Already authenticated (OAuth) - just save profile
    const form = new FormData();
    form.append('username', formData.username);
    form.append('display_name', formData.displayName);
    form.append('date_of_birth', formData.dateOfBirth);
    
    const result = await saveProfile(form);
    
    setIsSaving(false);
    
    if (result?.error) {
      setErrors({ submit: result.error });
      return;
    }
    
    // Clear saved state
    localStorage.removeItem('winalia_onboarding_state');
    
    // Go to identity step
    window.location.href = '/onboarding/identity';
  };

  const handleSkip = async () => {
    await skipToDashboard();
  };

  if (isLoading) {
    return (
      <AuthLayout showSideImage sideImageSrc="/winalia-main-9.16.png">
        <div className="flex h-full items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-winalia-violet" />
        </div>
      </AuthLayout>
    );
  }

  // Show verification message after email signup
  if (isVerificationSent) {
    return (
      <AuthLayout showSideImage sideImageSrc="/winalia-main-9.16.png">
        <div className="relative z-10 flex h-full w-full items-center justify-center px-6 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-md space-y-6 text-center"
          >
            <div className="flex justify-center">
              <Link href="/" className="inline-block">
                <Image src="/Logo/SVG/Logo icône/Logo icône couleur.svg" alt="Winalia" width={48} height={48} />
              </Link>
            </div>
            
            <motion.div variants={fadeUp} className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Check Your Email</h1>
              <p className="text-gray-600">
                We've sent a verification link to <strong>{formData.email}</strong>.<br />
                Click the link in the email to verify your account and continue.
              </p>
              <p className="text-sm text-gray-500">
                After verifying, you'll be redirected back to complete your profile.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout showSideImage sideImageSrc="/winalia-main-9.16.png">
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-md space-y-6"
        >
          {/* Logo */}
          <div className="flex justify-center">
            <Link href="/" className="inline-block">
              <Image src="/Logo/SVG/Logo icône/Logo icône couleur.svg" alt="Winalia" width={48} height={48} />
            </Link>
          </div>

          {/* Progress */}
          <div className="flex items-center justify-center gap-2">
            <div className="h-2 w-8 rounded-full bg-winalia-violet" />
            <div className="h-2 w-8 rounded-full bg-purple-200" />
            <div className="h-2 w-8 rounded-full bg-purple-200" />
          </div>

          <motion.div variants={fadeUp} className="space-y-2 text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              {isAuthenticated ? 'Complete Your Profile' : 'Create Your Account'}
            </h1>
            <p className="text-sm text-gray-600">
              {isAuthenticated 
                ? 'Just a few more details to get you started'
                : 'Enter your details to get started'}
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email and Password - only for non-authenticated users */}
            {!isAuthenticated && (
              <>
                <AuthInput
                  id="email"
                  label="Email"
                  type="email"
                  icon={Mail}
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onBlur={() => setTouched({ ...touched, email: true })}
                  error={touched.email ? errors.email : undefined}
                  required
                />

                <AuthInput
                  id="password"
                  label="Password"
                  type="password"
                  icon={Lock}
                  placeholder="Create a password (min 8 chars)"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  onBlur={() => setTouched({ ...touched, password: true })}
                  error={touched.password ? errors.password : undefined}
                  required
                />
              </>
            )}

            <AuthInput
              id="username"
              label="Username"
              type="text"
              icon={User}
              placeholder="Choose a unique username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              onBlur={() => setTouched({ ...touched, username: true })}
              error={touched.username ? errors.username : undefined}
              required
            />

            <AuthInput
              id="displayName"
              label="Display Name"
              type="text"
              icon={User}
              placeholder="How should we call you?"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              onBlur={() => setTouched({ ...touched, displayName: true })}
              error={touched.displayName ? errors.displayName : undefined}
              required
            />

            <div className="space-y-1.5">
              <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                Date of Birth
              </label>
              <div className="group relative">
                <Calendar className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-200 transition-colors group-focus-within:text-winalia-violet" />
                <input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  onBlur={() => setTouched({ ...touched, dateOfBirth: true })}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full rounded-2xl border border-purple-100 bg-white py-2.5 pl-12 pr-4 text-sm text-gray-900 shadow-sm transition-all focus:border-winalia-violet/60 focus:ring-2 focus:ring-purple-100 focus:outline-none"
                  required
                />
              </div>
              {touched.dateOfBirth && errors.dateOfBirth && (
                <p className="text-sm text-red-600">{errors.dateOfBirth}</p>
              )}
            </div>

            {errors.submit && (
              <p className="text-sm text-red-600 text-center">{errors.submit}</p>
            )}

            <motion.button
              type="submit"
              disabled={isSaving}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-winalia-violet to-winalia-rose py-3 font-semibold text-white shadow-lg shadow-purple-200 transition-all hover:shadow-xl hover:shadow-purple-300 disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-xs text-gray-500 text-center">
            Step 1 of 3 • Required information
          </p>
        </motion.div>
      </div>
    </AuthLayout>
  );
}
