'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Swords, Trophy, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

interface PlayNowModalProps {
  open: boolean;
  onClose: () => void;
  onCreateMatch?: () => void;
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

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1]
    }
  })
};

export default function PlayNowModal({ open, onClose, onCreateMatch }: PlayNowModalProps) {
  const router = useRouter();

  const handleCreateMatch = () => {
    onClose();
    if (onCreateMatch) {
      onCreateMatch();
    } else {
      router.push('/winamatch');
    }
  };

  const handleJoinRanked = () => {
    onClose();
    router.push('/ranked');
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
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex min-h-full items-center justify-center px-4 py-6"
          >
            <motion.div
              variants={dialogVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0a0f1d] dark:to-[#0d1221]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet/15 to-winalia-rose/15 dark:from-winalia-violet/20 dark:to-winalia-rose/20"
                  >
                    <Swords className="h-6 w-6 text-winalia-rose" />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Play Now
                    </h2>
                    <p className="text-sm text-slate-600 mt-0.5 dark:text-white/60">Choose your game mode</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="rounded-full border border-slate-200 p-2 text-slate-500 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 dark:border-white/10 dark:text-white/60 dark:hover:text-white dark:hover:border-white/30 dark:hover:bg-white/5"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <div className="grid gap-4">
                {/* Create Match Card */}
                <motion.button
                  custom={0}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={handleCreateMatch}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 text-left transition-all duration-200 hover:border-winalia-violet/40 dark:border-white/10 dark:from-[#161134] dark:via-[#090d1d] dark:to-[#020307]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-winalia-violet/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:from-winalia-violet/10" />
                  <div className="relative flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-winalia-violet/15 dark:bg-winalia-violet/20">
                          <Swords className="h-5 w-5 text-winalia-violet" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Create a Match</h3>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-winalia-violet dark:text-white/40" />
                  </div>
                </motion.button>

                {/* Join Ranked Card */}
                <motion.button
                  custom={1}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={handleJoinRanked}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 text-left transition-all duration-200 hover:border-winalia-rose/40 dark:border-white/10 dark:from-[#131b36] dark:via-[#0a0f1f] dark:to-[#050814]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-winalia-rose/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:from-winalia-rose/10" />
                  <div className="relative flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-winalia-rose/15 dark:bg-winalia-rose/20">
                          <Trophy className="h-5 w-5 text-winalia-rose" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Join Ranked</h3>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-winalia-rose dark:text-white/40" />
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
