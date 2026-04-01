'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Globe, Gamepad2, X, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

interface OnboardingModalProps {
  open: boolean;
  onComplete: (data: { platform: string; region: string }) => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } 
  },
  exit: { 
    opacity: 0, 
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } 
  },
};

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    transition: { 
      duration: 0.3, 
      ease: [0.4, 0, 0.2, 1],
      scale: { type: 'spring', stiffness: 300, damping: 30 }
    } 
  },
  exit: { 
    opacity: 0, 
    scale: 0.95, 
    y: 10, 
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } 
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

export default function OnboardingModal({ open, onComplete }: OnboardingModalProps) {
  const [platform, setPlatform] = useState('');
  const [region, setRegion] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({ platform, region });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex min-h-full items-center justify-center px-4 py-6 overflow-y-auto"
          >
            <motion.div
              variants={dialogVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-6 text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet/20 to-winalia-rose/20"
                >
                  <Gamepad2 className="h-8 w-8 text-winalia-violet" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  Complete Your Profile
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Tell us a bit more about your gaming setup
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <label htmlFor="platform" className="block text-sm font-medium text-gray-700">
                    Platform
                  </label>
                  <div className="relative group">
                    <Monitor className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
                    <select
                      id="platform"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="w-full rounded-2xl border border-purple-100 bg-white py-3.5 pl-12 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/60 focus:ring-2 focus:ring-purple-100 focus:outline-none appearance-none"
                      required
                    >
                      <option value="" disabled>Select your platform</option>
                      <option value="PC">PC</option>
                      <option value="Mobile">Mobile</option>
                      <option value="Console">Console</option>
                    </select>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.15 }}
                  className="space-y-2"
                >
                  <label htmlFor="region" className="block text-sm font-medium text-gray-700">
                    Region
                  </label>
                  <div className="relative group">
                    <Globe className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
                    <select
                      id="region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full rounded-2xl border border-purple-100 bg-white py-3.5 pl-12 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/60 focus:ring-2 focus:ring-purple-100 focus:outline-none appearance-none"
                      required
                    >
                      <option value="" disabled>Select your region</option>
                      <option value="EU">EU (Europe)</option>
                      <option value="NA_EAST">NA East</option>
                      <option value="NA_CENTRAL">NA Central</option>
                      <option value="NA_WEST">NA West</option>
                      <option value="SA">SA (South America)</option>
                      <option value="ASIA">Asia</option>
                      <option value="OCE">Oceania</option>
                      <option value="ME">Middle East</option>
                    </select>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.2 }}
                  className="pt-2"
                >
                  <AnimatedGradientButton
                    type="submit"
                    fullWidth
                  >
                    Continue
                    <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                  </AnimatedGradientButton>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}