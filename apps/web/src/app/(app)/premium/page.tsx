'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import ComparisonModal from '@/components/(app)/premium/ComparisonModal';
import PremiumUpgradeModal from '@/components/(app)/premium/PremiumUpgradeModal';
import { PlansGrid } from '@/components/(app)/premium/PlansGrid';
import { BenefitsGrid } from '@/components/(app)/premium/BenefitsGrid';
import { usePremiumPlans, usePremiumBenefits, useCurrentPlan } from '@/hooks/(app)/premium';
import type { Currency, PremiumPlan } from '@/types/premium';

export default function PremiumPage() {
  const variants = useAccessibleVariants();
  const [currency, setCurrency] = useState<Currency>('eur');
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PremiumPlan | null>(null);

  // Fetch data using hooks
  const { data: plans, isLoading: plansLoading, error: plansError, refetch: refetchPlans } = usePremiumPlans();
  const { data: benefits, isLoading: benefitsLoading, error: benefitsError, refetch: refetchBenefits } = usePremiumBenefits();
  const { data: currentPlanId } = useCurrentPlan();

  const handleUpgradeClick = (plan: PremiumPlan) => {
    setSelectedPlan(plan);
    setIsUpgradeModalOpen(true);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(15)}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-winalia-violet/20 to-winalia-rose/20 px-4 py-1.5 mb-4">
          <Sparkles className="h-4 w-4 text-winalia-violet" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">Premium Plans</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">Choose your plan.</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-white/60">No commitment. Cancel anytime</p>

        {/* Currency Toggle */}
        <div className="mt-6 flex items-center justify-center">
          <div className="inline-flex rounded-full border border-gray-200 bg-gray-100 p-1 dark:border-white/10 dark:bg-white/5">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrency('wcoins')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                currency === 'wcoins'
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 dark:text-white/70 dark:hover:text-white'
              }`}
            >
              W-Coins
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrency('eur')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                currency === 'eur'
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 dark:text-white/70 dark:hover:text-white'
              }`}
            >
              EUR (Save from 20%)
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Plans Grid */}
      <PlansGrid
        plans={plans}
        isLoading={plansLoading}
        error={plansError}
        onRetry={refetchPlans}
        currency={currency}
        currentPlanId={currentPlanId || 'free'}
        onUpgradeClick={handleUpgradeClick}
      />

      {/* Benefits Section */}
      <BenefitsGrid
        benefits={benefits}
        isLoading={benefitsLoading}
        error={benefitsError}
        onRetry={refetchBenefits}
        onCompareClick={() => setIsComparisonModalOpen(true)}
      />

      {/* Comparison Modal */}
      <ComparisonModal
        isOpen={isComparisonModalOpen}
        onClose={() => setIsComparisonModalOpen(false)}
      />

      {/* Upgrade Modal */}
      {selectedPlan && (
        <PremiumUpgradeModal
          isOpen={isUpgradeModalOpen}
          onClose={() => setIsUpgradeModalOpen(false)}
          plan={selectedPlan}
          currency={currency}
        />
      )}
    </div>
  );
}