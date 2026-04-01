'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CreditCard, Lock, Check, Crown } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import WCoinIcon from '@/components/shared/WCoinIcon';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan?: {
    id: string;
    name: string;
    price: number;
    currency: 'eur' | 'wcoins';
  };
}

export default function PaymentModal({ isOpen, onClose, plan }: PaymentModalProps) {
  const [step, setStep] = useState<'payment' | 'processing' | 'success'>('payment');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(true);

  if (!isOpen || !plan) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onClose();
        setStep('payment');
      }, 2500);
    }, 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet to-winalia-rose">
              <Crown className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Upgrade to {plan.name}</h2>
              <p className="text-sm text-white/60">
                <span className="inline-flex items-center gap-0.5">{plan.price.toFixed(2)}<WCoinIcon size={18} />/month</span>
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        <div className="p-6">
          {step === 'payment' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Payment Method Selection */}
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Payment Method</label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center gap-3 rounded-xl border p-4 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-winalia-violet bg-winalia-violet/10'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <CreditCard className="h-5 w-5 text-white" />
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-white">Card</p>
                      <p className="text-xs text-white/50">Visa, Mastercard</p>
                    </div>
                    {paymentMethod === 'card' && <Check className="h-5 w-5 text-winalia-violet" />}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPaymentMethod('paypal')}
                    className={`flex items-center gap-3 rounded-xl border p-4 transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-winalia-violet bg-winalia-violet/10'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex h-5 w-5 items-center justify-center">
                      <span className="text-xs font-bold text-[#0070BA]">P</span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-white">PayPal</p>
                      <p className="text-xs text-white/50">Fast checkout</p>
                    </div>
                    {paymentMethod === 'paypal' && <Check className="h-5 w-5 text-winalia-violet" />}
                  </motion.button>
                </div>
              </div>

              {paymentMethod === 'card' && (
                <>
                  {/* Card Number */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-white/70 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        value={expiryDate}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, '');
                          if (value.length >= 2) {
                            value = value.slice(0, 2) + '/' + value.slice(2, 4);
                          }
                          setExpiryDate(value);
                        }}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/70 mb-2">CVV</label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        placeholder="123"
                        maxLength={3}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Save Card */}
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3">
                      <Lock className="h-5 w-5 text-emerald-400" />
                      <div>
                        <p className="text-sm font-medium text-white">Save card for future payments</p>
                        <p className="text-xs text-white/50">Securely stored and encrypted</p>
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      onClick={() => setSaveCard(!saveCard)}
                      className={`relative h-6 w-11 rounded-full transition-colors ${
                        saveCard ? 'bg-winalia-violet' : 'bg-white/20'
                      }`}
                    >
                      <motion.div
                        animate={{ x: saveCard ? 20 : 2 }}
                        className="absolute top-1 h-4 w-4 rounded-full bg-white shadow-md"
                      />
                    </motion.button>
                  </div>
                </>
              )}

              {/* Security Notice */}
              <div className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3">
                <Lock className="h-5 w-5 flex-shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-medium text-white">Secure Payment</p>
                  <p className="mt-1 text-xs text-white/60">
                    256-bit SSL encryption. Your payment information is never stored on our servers.
                  </p>
                </div>
              </div>

              {/* Submit */}
              <AnimatedGradientButton type="submit" className="w-full" size="md">
                <span className="inline-flex items-center gap-1">Subscribe - {plan.price.toFixed(2)}<WCoinIcon size={20} />/month</span>
              </AnimatedGradientButton>

              <p className="text-center text-xs text-white/40">
                By subscribing, you agree to our Terms of Service and Privacy Policy
              </p>
            </form>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="h-16 w-16 rounded-full border-4 border-white/10 border-t-winalia-violet"
                />
              </div>
              <p className="mt-6 text-lg font-semibold text-white">Processing payment...</p>
              <p className="mt-2 text-sm text-white/60">This may take a few moments</p>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center justify-center py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg"
              >
                <Check className="h-10 w-10 text-white" />
              </motion.div>
              <h3 className="mt-6 text-2xl font-bold text-white">Welcome to {plan.name}!</h3>
              <p className="mt-2 text-sm text-white/60">Your subscription is now active</p>
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-white/70 text-center">
                  Confirmation email sent. Enjoy your premium benefits!
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}