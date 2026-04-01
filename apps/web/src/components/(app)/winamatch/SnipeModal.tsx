'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';

interface SnipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJoin: () => void;
}

export default function SnipeModal({ isOpen, onClose, onJoin }: SnipeModalProps) {
  const [opponentRevealed, setOpponentRevealed] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setPortalContainer(document.body);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setOpponentRevealed(false);
    }
  }, [isOpen]);

  if (!isOpen || !portalContainer) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] bg-black/85"
            onClick={onClose}
          />
          
          {/* Modal */}
          <div className="pointer-events-none fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-black/50 dark:border-white/10 dark:bg-[#1a1f2e]"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Modal Content */}
              <div className="p-5">
                {/* Header */}
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Snipe a match</h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-white/50">
                    Are you sure you want to use a snipe?
                  </p>
                </div>

                {!opponentRevealed ? (
                  <>
                    {/* Hidden Opponent */}
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/5 dark:bg-black/30">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-gray-100 dark:border-white/10 dark:bg-white/10">
                        <span className="text-xl font-bold text-gray-400 dark:text-white/30">?</span>
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-28 animate-pulse rounded-full bg-gray-200 dark:bg-white/10"></div>
                        <div className="h-2.5 w-20 animate-pulse rounded-full bg-gray-100 dark:bg-white/5"></div>
                      </div>
                    </div>

                    {/* Reveal Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setOpponentRevealed(true)}
                      className="w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-winalia-violet/20 transition-all hover:shadow-xl hover:shadow-winalia-rose/30"
                    >
                      Reveal Opponent(s)
                    </motion.button>
                  </>
                ) : (
                  <>
                    {/* Revealed Opponent */}
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/5 dark:bg-black/30">
                      <div className="relative h-11 w-11 flex-shrink-0">
                        <Image
                          src="/Avatars/Legendary/LebronJames.png"
                          alt="Opponent"
                          width={44}
                          height={44}
                          className="rounded-full ring-2 ring-winalia-violet/50"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#1a1f2e]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-sm font-bold text-gray-900 dark:text-white">ilyaqzy</h4>
                        <p className="flex items-center gap-1 truncate text-xs text-winalia-violet">
                          Playing as <span className="font-semibold">Aqzy el mago</span>
                          <span className="text-[10px]">🏆</span>
                        </p>
                      </div>
                    </div>

                    {/* Join Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onJoin}
                      className="w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-winalia-violet/20 transition-all hover:shadow-xl hover:shadow-winalia-rose/30"
                    >
                      Join Now
                    </motion.button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    portalContainer
  );
}
