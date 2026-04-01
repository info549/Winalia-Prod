'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, MapPin, Check, ArrowLeft, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AuthLayout } from '@/components/(auth)';
import { fadeUp } from '@/components/shared/AnimationConfig';
import { skipToDashboard, saveGamingPreferences } from '../actions';

const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'];
const REGIONS = ['North America', 'Europe', 'Asia', 'South America', 'Oceania', 'Africa'];

export default function GamingPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Save gaming preferences
    const form = new FormData();
    form.append('platform', selectedPlatform);
    form.append('region', selectedRegion);
    
    const result = await saveGamingPreferences(form);
    
    if (result?.error) {
      console.error('Failed to save gaming preferences:', result.error);
      // Still continue to dashboard even if save fails (optional data)
    }
    
    setIsSaving(false);
    await skipToDashboard();
  };

  const handleSkip = async () => {
    await skipToDashboard();
  };

  const handleBack = () => {
    window.location.href = '/onboarding/identity';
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
            <div className="h-2 w-8 rounded-full bg-green-500" />
            <div className="h-2 w-8 rounded-full bg-winalia-violet" />
          </div>

          <motion.div variants={fadeUp} className="space-y-2 text-center">
            <h1 className="text-2xl font-bold text-gray-900">Gaming Preferences</h1>
            <p className="text-sm text-gray-600">
              Select your main platform and region (optional)
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Platform Selection */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Gamepad2 className="h-4 w-4" />
                Primary Platform
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PLATFORMS.map((platform) => (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => setSelectedPlatform(platform)}
                    className={`rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                      selectedPlatform === platform
                        ? 'border-winalia-violet bg-purple-50 text-winalia-violet'
                        : 'border-purple-100 bg-white text-gray-700 hover:border-purple-200'
                    }`}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            {/* Region Selection */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <MapPin className="h-4 w-4" />
                Region
              </label>
              <div className="grid grid-cols-2 gap-2">
                {REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                      selectedRegion === region
                        ? 'border-winalia-violet bg-purple-50 text-winalia-violet'
                        : 'border-purple-100 bg-white text-gray-700 hover:border-purple-200'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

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
                    <Check className="h-4 w-4" />
                    Complete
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
            Step 3 of 3 • Optional • Can be completed later in settings
          </p>
        </motion.div>
      </div>
    </AuthLayout>
  );
}
