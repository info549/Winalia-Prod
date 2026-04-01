'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Users } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { AffiliateHeroCard } from './AffiliateHeroCard';
import { AffiliateStatsGrid } from './AffiliateStatsGrid';
import { AffiliateListItem } from './AffiliateListItem';
import { AffiliateEmptyState } from './AffiliateEmptyState';
import { AffiliateHeroSkeleton, AffiliateStatsGridSkeleton, AffiliateListSkeleton } from './AffiliateSkeletons';
import ProfileSection from '@/components/(app)/profile/ProfileSection';
import { useAffiliates } from '@/hooks/(app)/affiliates/useAffiliates';
import { createClient } from '@/lib/supabase/client';

export default function AffiliatesClient() {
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
          console.log('[Affiliates Client] User authenticated:', user.id);
        } else {
          console.log('[Affiliates Client] No authenticated user found');
        }
      } catch (error) {
        console.error('[Affiliates Client] Auth error:', error);
      } finally {
        setAuthLoading(false);
      }
    };
    
    getUserId();
  }, []);

  const { data, isLoading, error, refetch } = useAffiliates({ userId: userId || '' });

  // Authentication check
  if (!authLoading && !userId) {
    return (
      <motion.div
        id="profile-panel-affiliates"
        role="tabpanel"
        aria-labelledby="profile-tab-affiliates"
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Affiliate Program" description="Your affiliate statistics and earnings">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Users className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Authentication Required
              </h3>
              <p className="text-sm text-gray-600 dark:text-white/60">
                Please sign in to view your affiliate program
              </p>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  const isActuallyLoading = authLoading || isLoading;

  if (isActuallyLoading) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants.staggerContainer} className="space-y-4 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}><AffiliateHeroSkeleton /></motion.div>
        <motion.div variants={variants.fadeInUp(8)}>
          <ProfileSection title="Affiliate Statistics" description="Loading..."><AffiliateStatsGridSkeleton /></ProfileSection>
        </motion.div>
        <motion.div variants={variants.fadeInUp(10)}>
          <ProfileSection title="Your Affiliates" description="Loading..."><AffiliateListSkeleton /></ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants.staggerContainer} className="space-y-5 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Affiliate Program" description="Failed to load affiliate data">
            <div className="flex flex-col items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center dark:border-red-500/30 dark:bg-red-500/10">
              <AlertTriangle className="h-12 w-12 text-red-500 mb-3 dark:text-red-400" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Failed to load affiliates</h3>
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

  if (!data || !data.isAffiliate) {
    return (
      <motion.div id="profile-panel-affiliates" role="tabpanel" aria-labelledby="profile-tab-affiliates"
        variants={variants.staggerContainer} initial="hidden" animate="visible" className="space-y-4 sm:space-y-6">
        <motion.div variants={variants.fadeInUp(6)}><AffiliateEmptyState /></motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div id="profile-panel-affiliates" role="tabpanel" aria-labelledby="profile-tab-affiliates"
      variants={variants.staggerContainer} initial="hidden" animate="visible" className="space-y-4 sm:space-y-6">
      <motion.div variants={variants.fadeInUp(6)}>
        <AffiliateHeroCard code={data.code} link={data.link} commissionRate={data.commissionRate} />
      </motion.div>
      <motion.div variants={variants.fadeInUp(8)}>
        <ProfileSection title="Affiliate Statistics" description="Your affiliate performance">
          <AffiliateStatsGrid stats={data.stats} />
        </ProfileSection>
      </motion.div>
      <motion.div variants={variants.fadeInUp(10)}>
        <ProfileSection title="Your Affiliates" description={`${data.referrals.length} total affiliates`}>
          <div className="space-y-3">
            {data.referrals.map((referral) => (
              <AffiliateListItem key={referral.id} affiliate={referral} isExpanded={expandedReferral === referral.id}
                onToggle={() => setExpandedReferral(expandedReferral === referral.id ? null : referral.id)} />
            ))}
          </div>
        </ProfileSection>
      </motion.div>
    </motion.div>
  );
}