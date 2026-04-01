'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, CreditCard, Wallet, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import WCoinIcon from '@/components/shared/WCoinIcon';
import type { PremiumPlan, Currency } from '@/types/premium';

interface PremiumUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PremiumPlan;
  currency: Currency;
}

type PaymentMethod = 'card' | 'wcoins';
type PaymentStatus = 'idle' | 'processing' | 'success' | 'error';

export default function PremiumUpgradeModal({ 
  isOpen, 
  onClose, 
  plan,
  currency 
}: PremiumUpgradeModalProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('card');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const price = currency === 'wcoins' ? plan.priceWCoins : plan.priceEur;
  const IconComponent = plan.icon;

  const handleConfirmUpgrade = async () => {
    setPaymentStatus('processing');
    setErrorMessage('');

    try {
      // TODO: Implement Supabase payment/upgrade logic
      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate success/failure randomly for demo
          const success = Math.random() > 0.3;
          if (success) {
            resolve(true);
          } else {
            reject(new Error('Payment processing failed'));
          }
        }, 2000);
      });

      // If successful
      setPaymentStatus('success');
      
      // Auto-close after 3 seconds on success
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error: any) {
      setPaymentStatus('error');
      setErrorMessage(error.message || 'An unexpected error occurred. Please try again.');
    }
  };

  const handleClose = () => {
    setPaymentStatus('idle');
    setErrorMessage('');
    setSelectedPaymentMethod('card');
    onClose();
  };

  if (!isOpen) return null;

  // Success State Modal
  if (paymentStatus === 'success') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        />
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-white to-gray-50 p-8 text-center shadow-2xl dark:from-[#0d1629] dark:to-[#0a0f1d]"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20"
            >
              <CheckCircle className="h-10 w-10 text-emerald-400" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Subscription Activated!</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/60">
              Welcome to {plan.name}! Your subscription is now active.
            </p>
            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
              <p className="text-xs text-emerald-400">
                You now have access to all {plan.name} features. Enjoy your premium experience!
              </p>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  // Error State Modal
  if (paymentStatus === 'error') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        />
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-b from-white to-gray-50 p-8 text-center shadow-2xl dark:from-[#0d1629] dark:to-[#0a0f1d]"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-5 w-5" />
            </motion.button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/20"
            >
              <XCircle className="h-10 w-10 text-red-400" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Failed</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/60">{errorMessage}</p>
            <div className="mt-6 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleClose}
                className="flex-1 rounded-xl border border-gray-200 bg-gray-100 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Cancel
              </motion.button>
              <AnimatedGradientButton
                onClick={() => setPaymentStatus('idle')}
                className="flex-1"
                size="md"
              >
                Try Again
              </AnimatedGradientButton>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  // Main Upgrade Modal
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
            onClick={paymentStatus === 'processing' ? undefined : handleClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 32 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 shadow-2xl dark:border-white/10 dark:from-[#0d1629] dark:to-[#0a0f1d]"
            >
              {/* Close Button */}
              {paymentStatus !== 'processing' && (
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
              <div className="border-b border-gray-200 bg-gradient-to-r from-winalia-violet/10 to-winalia-rose/10 p-6 dark:border-white/10">
                <div className="flex items-start gap-4">
                  {IconComponent && (
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                      plan.id === 'premium' 
                        ? 'bg-gradient-to-br from-winalia-violet/20 to-winalia-rose/20' 
                        : 'bg-winalia-violet/20'
                    }`}>
                      <IconComponent className={`h-7 w-7 ${plan.iconColor}`} />
                    </div>
                  )}
                  <div className="flex-1">
                    <h2 className={`text-2xl font-bold ${
                      plan.id === 'premium' 
                        ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose bg-clip-text text-transparent' 
                        : 'text-winalia-violet'
                    }`}>
                      Upgrade to {plan.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600 dark:text-white/60">{plan.description}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Price Summary */}
                <div className="rounded-xl border border-gray-200 bg-gray-100 p-4 dark:border-white/10 dark:bg-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-white/60">Monthly subscription</span>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white inline-flex items-center gap-1">
                      {price.toFixed(2).replace('.', ',')}
                      <WCoinIcon size={28} />
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500 dark:text-white/40">Cancel anytime, no commitment</p>
                </div>

                {/* Features List */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">{plan.featureLabel}</h3>
                  <ul className="space-y-2">
                    {plan.features.slice(0, 3).map((feature, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-start gap-2.5"
                      >
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                        <span className="text-sm text-gray-700 dark:text-white/70">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Payment Method Selection */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Payment Method</h3>
                  <div className="grid gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedPaymentMethod('card')}
                      disabled={paymentStatus === 'processing'}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                        selectedPaymentMethod === 'card'
                          ? 'border-winalia-violet bg-winalia-violet/10'
                          : 'border-gray-200 bg-gray-100 hover:border-winalia-violet/30 hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10'
                      } ${paymentStatus === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        selectedPaymentMethod === 'card' ? 'bg-winalia-violet/30' : 'bg-winalia-violet/20'
                      }`}>
                        <CreditCard className="h-5 w-5 text-winalia-violet" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">Credit / Debit Card</p>
                        <p className="text-xs text-gray-600 dark:text-white/50">Visa, Mastercard, Amex</p>
                      </div>
                      {selectedPaymentMethod === 'card' && (
                        <Check className="h-5 w-5 text-winalia-violet" />
                      )}
                    </motion.button>

                    {currency === 'wcoins' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPaymentMethod('wcoins')}
                        disabled={paymentStatus === 'processing'}
                        className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                          selectedPaymentMethod === 'wcoins'
                            ? 'border-winalia-rose bg-winalia-rose/10'
                            : 'border-gray-200 bg-gray-100 hover:border-winalia-rose/30 hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10'
                        } ${paymentStatus === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          selectedPaymentMethod === 'wcoins' ? 'bg-winalia-rose/30' : 'bg-winalia-rose/20'
                        }`}>
                          <Wallet className="h-5 w-5 text-winalia-rose" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">W-Coins Balance</p>
                          <p className="text-xs text-gray-600 dark:text-white/50">Use your wallet balance</p>
                        </div>
                        {selectedPaymentMethod === 'wcoins' && (
                          <Check className="h-5 w-5 text-winalia-rose" />
                        )}
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: paymentStatus === 'processing' ? 1 : 1.02 }}
                    whileTap={{ scale: paymentStatus === 'processing' ? 1 : 0.98 }}
                    onClick={handleClose}
                    disabled={paymentStatus === 'processing'}
                    className={`flex-1 rounded-xl border border-gray-200 bg-gray-100 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 ${
                      paymentStatus === 'processing' ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    Cancel
                  </motion.button>
                  <AnimatedGradientButton
                    onClick={handleConfirmUpgrade}
                    disabled={paymentStatus === 'processing'}
                    className="flex-1"
                    size="md"
                  >
                    {paymentStatus === 'processing' ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      'Confirm Upgrade'
                    )}
                  </AnimatedGradientButton>
                </div>

                {/* Terms */}
                <p className="text-center text-xs text-gray-500 dark:text-white/40">
                  By upgrading, you agree to our{' '}
                  <a href="/terms" className="text-winalia-violet hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-winalia-violet hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}