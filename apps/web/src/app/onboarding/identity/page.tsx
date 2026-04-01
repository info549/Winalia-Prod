'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ImageIcon, Globe, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AuthLayout } from '@/components/(auth)';
import AuthInput from '@/components/(auth)/shared/AuthInput';
import { fadeUp } from '@/components/shared/AnimationConfig';
import { skipToDashboard, saveIdentity } from '../actions';

export default function IdentityPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    avatarUrl: '',
    country: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Save identity data
    const form = new FormData();
    form.append('avatar_url', formData.avatarUrl);
    form.append('country', formData.country);
    
    const result = await saveIdentity(form);
    
    setIsSaving(false);
    
    if (result?.error) {
      console.error('Failed to save identity:', result.error);
      // Still continue to next step even if save fails (optional data)
    }
    
    window.location.href = '/onboarding/gaming';
  };

  const handleSkip = async () => {
    await skipToDashboard();
  };

  const handleBack = () => {
    window.location.href = '/onboarding/profile';
  };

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
            <div className="h-2 w-8 rounded-full bg-green-500" />
            <div className="h-2 w-8 rounded-full bg-winalia-violet" />
            <div className="h-2 w-8 rounded-full bg-purple-200" />
          </div>

          <motion.div variants={fadeUp} className="space-y-2 text-center">
            <h1 className="text-2xl font-bold text-gray-900">Personalize Your Profile</h1>
            <p className="text-sm text-gray-600">
              Add an avatar and select your country (optional)
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Avatar placeholder */}
            <div className="flex flex-col items-center gap-3">
              <div className="h-24 w-24 rounded-full bg-purple-100 flex items-center justify-center border-4 border-purple-50">
                <ImageIcon className="h-10 w-10 text-purple-300" />
              </div>
              <button
                type="button"
                className="text-sm text-winalia-violet hover:text-winalia-violet/80 font-medium"
              >
                Upload avatar (optional)
              </button>
            </div>

            <AuthInput
              id="country"
              label="Country"
              type="text"
              icon={Globe}
              placeholder="Select your country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            />

            <div className="flex gap-3 pt-2">
              <motion.button
                type="button"
                onClick={handleBack}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-purple-200 bg-white py-3 font-semibold text-gray-700 transition-colors hover:bg-purple-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </motion.button>

              <motion.button
                type="submit"
                disabled={isSaving}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-winalia-violet to-winalia-rose py-3 font-semibold text-white shadow-lg shadow-purple-200 transition-all hover:shadow-xl hover:shadow-purple-300 disabled:opacity-50"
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
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="w-full text-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Skip to dashboard
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center">
            Step 2 of 3 • Optional • Can be completed later in settings
          </p>
        </motion.div>
      </div>
    </AuthLayout>
  );
}
