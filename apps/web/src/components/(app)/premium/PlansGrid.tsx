'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { PlanCard } from './PlanCard';
import { PlanCardSkeleton } from './PlanCardSkeleton';
import { ErrorState } from './ErrorState';
import type { PremiumPlan, Currency } from '@/types/premium';

interface PlansGridProps {
  plans: PremiumPlan[] | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  currency: Currency;
  currentPlanId: string;
  onUpgradeClick?: (plan: PremiumPlan) => void;
}

export function PlansGrid({ 
  plans, 
  isLoading, 
  error, 
  onRetry, 
  currency, 
  currentPlanId,
  onUpgradeClick,
}: PlansGridProps) {
  const variants = useAccessibleVariants();
  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="grid gap-6 lg:grid-cols-3"
    >
      {isLoading ? (
        <>
          <PlanCardSkeleton />
          <PlanCardSkeleton />
          <PlanCardSkeleton />
        </>
      ) : (
        plans?.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            currency={currency}
            currentPlanId={currentPlanId}
            onUpgradeClick={onUpgradeClick}
          />
        ))
      )}
    </motion.div>
  );
}