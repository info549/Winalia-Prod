'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Sparkles, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

type GiftState = 'input' | 'processing' | 'success' | 'error';

interface GiftBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (recipient: string) => Promise<{ success: boolean; message?: string }>;
  productName: string;
  productImage?: string;
  productType: string;
}

export default function GiftBoxModal({
  isOpen,
  onClose,
  onConfirm,
  productName,
  productImage,
  productType,
}: GiftBoxModalProps) {
  const [recipient, setRecipient] = useState('');
  const [giftState, setGiftState] = useState<GiftState>('input');
  const [errorMessage, setErrorMessage] = useState('');

  const handleClose = () => {
    setRecipient('');
    setGiftState('input');
    setErrorMessage('');
    onClose();
  };

  const handleSendGift = async () => {
    if (!recipient.trim()) {
      setGiftState('error');
      setErrorMessage('Please enter a recipient username or email.');
      return;
    }

    setGiftState('processing');
    try {
      const result = await onConfirm(recipient.trim());
      if (result.success) {
        setGiftState('success');
        setTimeout(() => {
          handleClose();
        }, 2000);
      } else {
        setGiftState('error');
        setErrorMessage(result.message || 'Failed to send gift. Please try again.');
      }
    } catch (error) {
      setGiftState('error');
      setErrorMessage('An error occurred while sending the gift.');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 32 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
            >
              {/* Close Button */}
              {giftState !== 'processing' && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClose}
                  className="absolute right-4 top-4 z-10 rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              )}

              {/* Header */}
              <div className="border-b border-gray-200 bg-gradient-to-r from-winalia-violet/10 to-winalia-rose/10 p-6 text-center dark:border-white/10">
                {giftState === 'processing' && (
                  <>
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg">
                      <Loader2 className="h-10 w-10 animate-spin text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Sending Gift...</h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Please wait</p>
                  </>
                )}

                {giftState === 'success' && (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg"
                    >
                      <CheckCircle2 className="h-10 w-10 text-white" />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gift Sent!</h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Your gift has been delivered</p>
                  </>
                )}

                {giftState === 'error' && (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 shadow-lg"
                    >
                      <XCircle className="h-10 w-10 text-white" />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Failed to Send</h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-white/60">{errorMessage}</p>
                  </>
                )}

                {giftState === 'input' && (
                  <>
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg"
                    >
                      <Gift className="h-10 w-10 text-white" />
                    </motion.div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-winalia-violet to-winalia-rose bg-clip-text text-transparent">
                      Send as Gift
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Share this item with a friend</p>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {(giftState === 'input' || giftState === 'processing') && (
                  <>
                    {/* Product Preview */}
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                      <div className="flex items-center gap-4">
                        {productImage && (
                          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white/5 overflow-hidden">
                            <Image
                              src={productImage}
                              alt={productName}
                              width={64}
                              height={64}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 uppercase tracking-wide dark:text-white/50">{productType}</p>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">{productName}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {giftState === 'input' && (
                  <>
                    {/* Recipient Input */}
                    <div>
                      <label htmlFor="recipient" className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                        Recipient Username or Email
                      </label>
                      <input
                        id="recipient"
                        type="text"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="Enter username or email..."
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40"
                      />
                    </div>

                    {/* Info Box */}
                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
                      <div className="flex items-start gap-3">
                        <Sparkles className="h-5 w-5 flex-shrink-0 text-blue-400 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">Gift Info</p>
                          <p className="mt-1 text-xs text-blue-600 dark:text-blue-200/80">
                            The recipient will receive this item in their inventory. The cost will be deducted from your balance.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleClose}
                        className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                      >
                        Cancel
                      </motion.button>
                      <AnimatedGradientButton
                        onClick={handleSendGift}
                        className="flex-1"
                        size="md"
                      >
                        Send Gift
                      </AnimatedGradientButton>
                    </div>
                  </>
                )}

                {giftState === 'error' && (
                  <div className="flex justify-center pt-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setGiftState('input')}
                      className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                      Try Again
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
