'use client';

import { motion } from 'framer-motion';
import { X, Check, Crown, Gem, Zap, Shield, Clock, Award } from 'lucide-react';
import WCoinIcon from '@/components/shared/WCoinIcon';

interface PlanComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PlanComparisonModal({ isOpen, onClose }: PlanComparisonModalProps) {
  if (!isOpen) return null;

  const features = [
    { name: 'Access to WinaMatch & Ranked', free: true, plus: true, premium: true },
    { name: 'Match confirmation time', free: '10 min', plus: '7 min', premium: '3 min' },
    { name: 'Tipping fees', free: '10%', plus: '5%', premium: '0%' },
    { name: 'Concurrent matches', free: '1', plus: '3', premium: 'Unlimited' },
    { name: 'Withdrawal speed', free: 'Standard', plus: 'Standard', premium: '24h' },
    { name: 'Exclusive badge', free: false, plus: true, premium: true },
    { name: 'Premium Battle Pass rewards', free: false, plus: false, premium: true },
    { name: 'Exclusive tournaments', free: false, plus: false, premium: true },
    { name: 'Priority support', free: false, plus: false, premium: true },
    { name: 'Custom profile themes', free: false, plus: false, premium: true },
  ];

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
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-4xl max-h-[90vh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0d1629]/95 backdrop-blur-sm p-6">
          <h2 className="text-lg font-bold text-white">Compare Plans</h2>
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
          {/* Plan Headers */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="col-span-1" />
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-sm font-semibold text-white">Free</p>
              <p className="text-2xl font-bold text-white">0</p>
              <p className="text-xs text-white/50">/month</p>
            </div>
            <div className="rounded-xl border border-winalia-violet/30 bg-winalia-violet/10 p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Crown className="h-4 w-4 text-winalia-violet" />
                <p className="text-sm font-semibold text-white">Plus</p>
              </div>
              <p className="text-2xl font-bold text-white inline-flex items-center gap-1">2,99<WCoinIcon size={24} /></p>
              <p className="text-xs text-white/50">/month</p>
            </div>
            <div className="rounded-xl border border-winalia-rose/30 bg-gradient-to-br from-winalia-violet/10 to-winalia-rose/10 p-4 text-center ring-2 ring-winalia-violet/20">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Gem className="h-4 w-4 text-winalia-rose" />
                <p className="text-sm font-semibold text-white">Premium</p>
              </div>
              <p className="text-2xl font-bold text-white inline-flex items-center gap-1">7,49<WCoinIcon size={24} /></p>
              <p className="text-xs text-white/50">/month</p>
            </div>
          </div>

          {/* Features Comparison */}
          <div className="space-y-1">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="grid grid-cols-4 gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 hover:bg-white/[0.04] transition-colors"
              >
                <div className="col-span-1 flex items-center">
                  <p className="text-sm text-white/80">{feature.name}</p>
                </div>
                <div className="flex items-center justify-center">
                  {typeof feature.free === 'boolean' ? (
                    feature.free ? (
                      <Check className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <X className="h-5 w-5 text-white/20" />
                    )
                  ) : (
                    <span className="text-sm text-white/70">{feature.free}</span>
                  )}
                </div>
                <div className="flex items-center justify-center">
                  {typeof feature.plus === 'boolean' ? (
                    feature.plus ? (
                      <Check className="h-5 w-5 text-winalia-violet" />
                    ) : (
                      <X className="h-5 w-5 text-white/20" />
                    )
                  ) : (
                    <span className="text-sm text-white/70">{feature.plus}</span>
                  )}
                </div>
                <div className="flex items-center justify-center">
                  {typeof feature.premium === 'boolean' ? (
                    feature.premium ? (
                      <Check className="h-5 w-5 text-winalia-rose" />
                    ) : (
                      <X className="h-5 w-5 text-white/20" />
                    )
                  ) : (
                    <span className="text-sm font-medium text-white">{feature.premium}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Benefits */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <Zap className="mx-auto h-8 w-8 text-amber-400" />
              <p className="mt-2 text-sm font-semibold text-white">Faster Matches</p>
              <p className="mt-1 text-xs text-white/60">Get matched quicker with premium</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <Shield className="mx-auto h-8 w-8 text-blue-400" />
              <p className="mt-2 text-sm font-semibold text-white">Lower Fees</p>
              <p className="mt-1 text-xs text-white/60">Keep more of your earnings</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <Award className="mx-auto h-8 w-8 text-purple-400" />
              <p className="mt-2 text-sm font-semibold text-white">Exclusive Access</p>
              <p className="mt-1 text-xs text-white/60">Special tournaments & rewards</p>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}