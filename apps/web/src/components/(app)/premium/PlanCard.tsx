'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import WCoinIcon from '@/components/shared/WCoinIcon';
import type { PremiumPlan, Currency } from '@/types/premium';

interface PlanCardProps {
  plan: PremiumPlan;
  currency: Currency;
  currentPlanId: string;
  onUpgradeClick?: (plan: PremiumPlan) => void;
}

export function PlanCard({ plan, currency, currentPlanId, onUpgradeClick }: PlanCardProps) {
  const variants = useAccessibleVariants();
  const IconComponent = plan.icon;
  const price = currency === 'wcoins' ? plan.priceWCoins : plan.priceEur;
  const isCurrentPlan = currentPlanId === plan.id;

  const handleUpgrade = () => {
    if (onUpgradeClick && !isCurrentPlan && plan.id !== 'free') {
      onUpgradeClick(plan);
    }
  };

  return (
    <motion.div
      variants={variants.cardEntrance}
      whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl border p-6 shadow-lg transition-all ${
        plan.popular 
          ? 'border-winalia-violet/30 bg-gradient-to-b from-white to-gray-50 ring-2 ring-winalia-violet/20 dark:from-[#0d1629] dark:to-[#0a0f1d]' 
          : 'border-gray-200 bg-gradient-to-b from-white to-gray-50 dark:border-white/5 dark:from-[#0d1629] dark:to-[#0a0f1d]'
      }`}
    >
      {/* Animated Background Gradient */}
      {plan.popular && (
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-violet bg-[length:200%_100%]"
        />
      )}

      {/* Plan Header */}
      <div className="relative flex items-start justify-between">
        <div>
          <h3 className={`text-xl font-bold ${
            plan.id === 'plus' ? 'text-winalia-violet' : 
            plan.id === 'premium' ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose bg-clip-text text-transparent' : 
            'text-gray-900 dark:text-white'
          }`}>
            {plan.name}
          </h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-white/60 pr-16">{plan.description}</p>
        </div>
        {IconComponent && (
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            plan.id === 'premium' ? 'bg-gradient-to-br from-winalia-violet/20 to-winalia-rose/20' : 'bg-winalia-violet/20'
          }`}>
            <IconComponent className={`h-5 w-5 ${plan.iconColor}`} />
          </div>
        )}
      </div>

      {/* Price */}
      <div className="relative mt-6 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-gray-900 dark:text-white inline-flex items-center gap-1">
          {price === 0 ? '0' : price.toFixed(2).replace('.', ',')}
          {price > 0 && <WCoinIcon size={30} />}
        </span>
        <span className="text-sm text-gray-500 dark:text-white/50">/month</span>
      </div>

      {/* CTA Button */}
      <div className="relative mt-5">
        {plan.buttonStyle === 'gradient' ? (
          <AnimatedGradientButton 
            className="w-full" 
            size="md"
            disabled={isCurrentPlan}
            onClick={handleUpgrade}
          >
            {isCurrentPlan ? 'Current Plan' : plan.buttonText}
          </AnimatedGradientButton>
        ) : plan.buttonStyle === 'outline' ? (
          <motion.button
            whileHover={{ scale: isCurrentPlan ? 1 : 1.02 }}
            whileTap={{ scale: isCurrentPlan ? 1 : 0.98 }}
            disabled={isCurrentPlan}
            onClick={handleUpgrade}
            className={`w-full rounded-xl border-2 py-2.5 text-sm font-semibold transition-colors ${
              isCurrentPlan
                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed dark:border-white/10 dark:bg-white/5 dark:text-white/40'
                : 'border-winalia-violet bg-transparent text-winalia-violet hover:bg-winalia-violet/10'
            }`}
          >
            {isCurrentPlan ? 'Current Plan' : plan.buttonText}
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: isCurrentPlan ? 1 : 1.02 }}
            whileTap={{ scale: isCurrentPlan ? 1 : 0.98 }}
            disabled={isCurrentPlan}
            onClick={handleUpgrade}
            className={`w-full rounded-xl border py-2.5 text-sm font-semibold transition-colors ${
              isCurrentPlan
                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed dark:border-white/10 dark:bg-white/5 dark:text-white/40'
                : 'border-gray-200 bg-gray-100 text-gray-900 hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10'
            }`}
          >
            {isCurrentPlan ? 'Current Plan' : plan.buttonText}
          </motion.button>
        )}
      </div>

      {/* Features */}
      <div className="relative mt-6">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">{plan.featureLabel}</p>
        <ul className="mt-3 space-y-2.5">
          {plan.features.map((feature, featureIndex) => (
            <motion.li 
              key={featureIndex}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + featureIndex * 0.05 }}
              className="flex items-start gap-2.5"
            >
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
              <span className="text-sm text-gray-700 dark:text-white/70">{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}