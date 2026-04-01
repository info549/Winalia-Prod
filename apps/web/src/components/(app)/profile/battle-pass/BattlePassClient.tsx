'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import BattlePassSection from '@/components/(app)/dashboard/BattlePassSection';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useBattlePass } from '@/hooks/(app)/battle-pass/useBattlePass';
import { useClaimBattlePassReward } from '@/hooks/(app)/battle-pass/useClaimBattlePassReward';
import { useAuthContext } from '@/components/providers/auth-session-provider';
import { RewardCard } from './RewardCard';
import { ProgressCardSkeleton, RewardsGridSkeleton } from './SkeletonLoader';

export default function BattlePassClient() {
  const variants = useAccessibleVariants();
  const { user, isLoading: authLoading } = useAuthContext();
  
  // Don't try to load battle pass if user is not authenticated
  const userId = user?.id;
  
  const { progress, rewards, isLoading, error, refresh } = useBattlePass(userId || null);
  const { claimReward, isClaiming, error: claimError } = useClaimBattlePassReward(userId || null);

  const handleClaim = (rewardId: string) => {
    if (userId) {
      claimReward(rewardId);
    }
  };

  if (authLoading || isLoading) {
    return (
      <motion.div
        id="profile-panel-battle-pass"
        role="tabpanel"
        aria-labelledby="profile-tab-battle-pass"
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(8)}>
          <ProgressCardSkeleton />
        </motion.div>
        <motion.div variants={variants.fadeInUp(9)}>
          <RewardsGridSkeleton />
        </motion.div>
      </motion.div>
    );
  }

  if (!user) {
    return (
      <motion.div
        id="profile-panel-battle-pass"
        role="tabpanel"
        aria-labelledby="profile-tab-battle-pass"
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(8)} className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-white">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold">Authentication Required</p>
              <p className="mt-1 text-xs text-white/70">Please log in to view your battle pass progress</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      id="profile-panel-battle-pass"
      role="tabpanel"
      aria-labelledby="profile-tab-battle-pass"
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5 sm:space-y-6"
    >
      <motion.div variants={variants.fadeInUp(8)} whileHover={{ y: -2, transition: { duration: 0.2 } }}>
        {isLoading ? <ProgressCardSkeleton /> : <BattlePassSection hideCta variant="dark" battlePassData={progress && rewards ? { progress, rewards } : undefined} />}
      </motion.div>

      {error && (
        <motion.div variants={variants.fadeInUp(9)} className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-white">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold">Failed to load battle pass data</p>
              <p className="mt-1 text-xs text-white/70">{error.message}</p>
            </div>
            <button onClick={refresh} className="rounded-lg bg-red-500/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500/30">
              Retry
            </button>
          </div>
        </motion.div>
      )}

      {claimError && (
        <motion.div variants={variants.fadeInUp(9)} className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4 text-white">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-amber-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold">Failed to claim reward</p>
              <p className="mt-1 text-xs text-white/70">{claimError.message}</p>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div variants={variants.fadeInUp(10)} whileHover={{ y: -2, transition: { duration: 0.2 } }}>
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <header className="mb-3 sm:mb-4">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Your rewards</h2>
          </header>
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {isClaiming && 'Claiming reward...'}
            {claimError && `Failed to claim reward: ${claimError.message}`}
          </div>
          {isLoading ? (
            <RewardsGridSkeleton count={6} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rewards.map((reward) => (
                <RewardCard key={reward.id} reward={reward} isClaiming={isClaiming} onClaim={handleClaim} isPremiumUser={progress?.isPremium ?? false} />
              ))}
            </div>
          )}
        </section>
      </motion.div>

      <motion.div variants={variants.fadeInUp(12)} whileHover={{ y: -2, transition: { duration: 0.2 } }}>
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <header className="mb-3 sm:mb-4">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">How it works</h2>
          </header>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { step: '1', title: 'Play Matches', desc: 'Earn XP for every match you play.' },
              { step: '2', title: 'Level Up', desc: 'Reach new tiers to unlock rewards.' },
              { step: '3', title: 'Claim Rewards', desc: 'Collect badges, coins, and avatars.' },
            ].map((item) => (
              <motion.div key={item.step} whileHover={{ y: -2 }} className="rounded-xl border border-gray-200 bg-gray-50 p-4 transition-all dark:border-white/10 dark:bg-white/5">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose text-sm font-bold text-white">
                  {item.step}
                </div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.title}</p>
                <p className="mt-1 text-xs text-gray-600 dark:text-white/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
}