'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, X } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

interface EpicGamesModalProps {
  open: boolean;
  onComplete: (epicId: string | null) => void;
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

export default function EpicGamesModal({ open, onComplete }: EpicGamesModalProps) {
  const [epicId, setEpicId] = useState('');
  const [isEpicConnected, setIsEpicConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleEpicConnect = () => {
    // TODO: Implement Epic Games OAuth flow
    // For now, simulate connection
    setIsConnecting(true);
    
    // Simulate OAuth redirect and callback
    // In production, this would redirect to Epic Games OAuth
    // Example: window.location.href = `https://www.epicgames.com/id/authorize?client_id=${CLIENT_ID}&response_type=code&scope=basic_profile&redirect_uri=${REDIRECT_URI}`;
    
    // Mock successful connection
    setTimeout(() => {
      const mockEpicId = 'EpicUser' + Math.floor(Math.random() * 10000);
      setEpicId(mockEpicId);
      setIsEpicConnected(true);
      setIsConnecting(false);
    }, 1000);
  };

  const handleContinue = () => {
    onComplete(isEpicConnected ? epicId : null);
  };

  const handleSkip = () => {
    onComplete(null);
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
                  Connect Epic Games
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Link your Epic Games account to verify match results for Fortnite
                </p>
              </div>

              <div className="space-y-5">
                {!isEpicConnected ? (
                  <motion.button
                    type="button"
                    onClick={handleEpicConnect}
                    disabled={isConnecting}
                    whileHover={!isConnecting ? { scale: 1.02, y: -2 } : {}}
                    whileTap={!isConnecting ? { scale: 0.98 } : {}}
                    className="w-full flex items-center justify-start gap-3 rounded-2xl border-2 border-purple-100 bg-white py-3.5 px-4 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:border-winalia-violet/40 hover:bg-purple-50/50 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Gamepad2 className="h-5 w-5 text-winalia-violet" />
                    {isConnecting ? 'Connecting...' : 'Connect Epic Games'}
                  </motion.button>
                ) : (
                  <div className="flex items-center justify-between rounded-2xl border-2 border-green-100 bg-green-50/50 py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <Gamepad2 className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{epicId}</p>
                        <p className="text-xs text-gray-600">Connected</p>
                      </div>
                    </div>
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
                      <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                )}

                <div className="rounded-xl bg-purple-50/50 border border-purple-100 p-4">
                  <p className="text-xs text-gray-600 leading-relaxed">
                    <span className="font-semibold text-gray-700">Why connect?</span> Your Epic Games account helps us verify match results automatically for Fortnite games. You can skip this step if you play other games.
                  </p>
                </div>

                <div className="flex gap-3 pt-2">
                  <motion.button
                    type="button"
                    onClick={handleSkip}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 rounded-2xl border-2 border-gray-200 bg-white py-3 px-4 text-sm font-semibold text-gray-700 transition-all duration-200 hover:border-gray-300 hover:bg-gray-50"
                  >
                    Skip for now
                  </motion.button>
                  
                  <div className="flex-1">
                    <AnimatedGradientButton
                      onClick={handleContinue}
                      disabled={!isEpicConnected}
                      fullWidth
                    >
                      Continue
                    </AnimatedGradientButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}