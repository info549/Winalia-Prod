'use client';

import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { BenefitCard } from './BenefitCard';
import { BenefitCardSkeleton } from './BenefitCardSkeleton';
import { ErrorState } from './ErrorState';
import type { PremiumBenefit } from '@/types/premium';

interface BenefitsGridProps {
  benefits: PremiumBenefit[] | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onCompareClick: () => void;
}

export function BenefitsGrid({ 
  benefits, 
  isLoading, 
  error, 
  onRetry, 
  onCompareClick,
}: BenefitsGridProps) {
  const variants = useAccessibleVariants();
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(25)}
      className="rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-6 shadow-lg dark:border-white/5 dark:from-[#0d1629] dark:to-[#0a0f1d]"
    >
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-winalia-violet/20 px-4 py-1.5 mb-3">
          <Sparkles className="h-4 w-4 text-winalia-violet" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">Why Go Premium?</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Unlock exclusive benefits</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-white/60 max-w-2xl mx-auto">
          All plans include access to WinaMatch and Ranked. Upgrade anytime to unlock faster confirmations, lower fees, and exclusive rewards.
        </p>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={onRetry} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            <>
              <BenefitCardSkeleton />
              <BenefitCardSkeleton />
              <BenefitCardSkeleton />
              <BenefitCardSkeleton />
            </>
          ) : (
            benefits?.map((benefit, index) => (
              <BenefitCard key={benefit.label} benefit={benefit} index={index} />
            ))
          )}
        </div>
      )}

      <div className="mt-6 text-center">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onCompareClick}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-100 px-6 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
        >
          Compare all features
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}