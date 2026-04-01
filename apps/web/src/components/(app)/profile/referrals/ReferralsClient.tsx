'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, AlertTriangle } from 'lucide-react';
import ProfileSection from '@/components/(app)/profile/ProfileSection';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useReferrals } from '@/hooks/(app)/referrals/useReferrals';
import { ReferralHeroCard } from './ReferralHeroCard';
import { ReferralStatsGrid } from './ReferralStatsGrid';
import { ReferralListItem } from './ReferralListItem';
import { ReferralHeroSkeleton, ReferralStatsGridSkeleton, ReferralListSkeleton } from './ReferralSkeletons';
import { createClient } from '@/lib/supabase/client';

export default function ReferralsClient() {
  const variants = useAccessibleVariants();
  const [expandedReferral, setExpandedReferral] = useState<string | null>(null);
  
  // Get actual user ID from authentication
  const [userId, setUserId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const getUserId = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUserId(user.id);
          console.log('[Referrals Client] User authenticated:', user.id);
        } else {
          console.log('[Referrals Client] No authenticated user found');
        }
      } catch (error) {
        console.error('[Referrals Client] Auth error:', error);
      } finally {
        setAuthLoading(false);
      }
    };
    
    getUserId();
  }, []);

  const { data, isLoading, error, refetch } = useReferrals({ userId: userId || '' });

  const isActuallyLoading = authLoading || isLoading;

  if (isActuallyLoading) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants.staggerContainer} className="space-y-4 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}><ReferralHeroSkeleton /></motion.div>
        <motion.div variants={variants.fadeInUp(8)}>
          <ProfileSection title="Referral Statistics" description="Loading..."><ReferralStatsGridSkeleton /></ProfileSection>
        </motion.div>
        <motion.div variants={variants.fadeInUp(10)}>
          <ProfileSection title="Your Referrals" description="Loading..."><ReferralListSkeleton /></ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  // Authentication check
  if (!authLoading && !userId) {
    return (
      <motion.div
        id="profile-panel-referrals"
        role="tabpanel"
        aria-labelledby="profile-tab-referrals"
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Referral Program" description="Your referral statistics and earnings">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Users className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Authentication Required
              </h3>
              <p className="text-sm text-gray-600 dark:text-white/60">
                Please sign in to view your referral program
              </p>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  if (isLoading) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants.staggerContainer} className="space-y-4 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}><ReferralHeroSkeleton /></motion.div>
        <motion.div variants={variants.fadeInUp(8)}>
          <ProfileSection title="Referral Statistics" description="Loading..."><ReferralStatsGridSkeleton /></ProfileSection>
        </motion.div>
        <motion.div variants={variants.fadeInUp(10)}>
          <ProfileSection title="Your Referrals" description="Loading..."><ReferralListSkeleton /></ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants.staggerContainer} className="space-y-5 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Referral Program" description="Failed to load referral data">
            <div className="flex flex-col items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center dark:border-red-500/30 dark:bg-red-500/10">
              <AlertTriangle className="h-12 w-12 text-red-500 mb-3 dark:text-red-400" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Failed to load referrals</h3>
              <p className="text-sm text-red-600 dark:text-red-400 mb-4">{error}</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={refetch}
                className="rounded-full bg-gray-200 px-6 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10">
                Try Again
              </motion.button>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  if (!data || data.referrals.length === 0) {
    return (
      <motion.div id="profile-panel-referrals" role="tabpanel" aria-labelledby="profile-tab-referrals"
        variants={variants.staggerContainer} initial="hidden" animate="visible" className="space-y-4 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}>
          <ReferralHeroCard code={data?.summary.code || ''} link={data?.summary.link || ''} />
        </motion.div>
        <motion.div variants={variants.fadeInUp(8)}>
          <ProfileSection title="Your Referrals" description="No referrals yet">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Users className="h-12 w-12 text-gray-300 dark:text-white/20 mb-4" />
              <p className="text-lg font-semibold text-gray-900 dark:text-white">No referrals yet</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-white/60">Share your referral link to start earning rewards</p>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  const { summary, referrals } = data;

  return (
    <motion.div id="profile-panel-referrals" role="tabpanel" aria-labelledby="profile-tab-referrals"
      variants={variants.staggerContainer} initial="hidden" animate="visible" className="space-y-4 sm:space-y-6">
      <motion.div variants={variants.fadeInUp(6)}>
        <ReferralHeroCard code={summary.code} link={summary.link} />
      </motion.div>
      <motion.div variants={variants.fadeInUp(8)}>
        <ProfileSection title="Referral Statistics" description="Your referral performance">
          <ReferralStatsGrid summary={summary} />
        </ProfileSection>
      </motion.div>
      <motion.div variants={variants.fadeInUp(10)}>
        <ProfileSection title="Your Referrals" description={`${referrals.length} total referrals`}>
          <div className="space-y-3">
            {referrals.map((referral) => (
              <ReferralListItem key={referral.id} referral={referral} isExpanded={expandedReferral === referral.id}
                onToggle={() => setExpandedReferral(expandedReferral === referral.id ? null : referral.id)} />
            ))}
          </div>
        </ProfileSection>
      </motion.div>
    </motion.div>
  );
}