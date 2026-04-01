'use client';

import { motion } from 'framer-motion';
import { Loader2, AlertTriangle, Gamepad2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import ProfileSection from '@/components/(app)/profile/ProfileSection';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useMatchHistory, useMatchStats } from '@/hooks/(app)/matches';
import { MatchCard } from '@/components/(app)/profile/MatchCard';
import { MatchCardSkeleton } from '@/components/(app)/profile/MatchCardSkeleton';
import { MatchStatsGrid } from './MatchStatsGrid';
import { MatchStatsGridSkeleton } from './MatchStatsGridSkeleton';
import { createClient } from '@/lib/supabase/client';

export default function MatchesClient() {
  const variants = useAccessibleVariants();
  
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
          console.log('[Matches Client] User authenticated:', user.id);
        } else {
          console.log('[Matches Client] No authenticated user found');
        }
      } catch (error) {
        console.error('[Matches Client] Auth error:', error);
      } finally {
        setAuthLoading(false);
      }
    };
    
    getUserId();
  }, []);
  
  const { 
    data: matchHistory, 
    isLoading: historyLoading, 
    error: historyError,
    refetch: refetchHistory 
  } = useMatchHistory({ userId: userId || '', pageSize: 10 });
  
  const {
    data: matchStats,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats
  } = useMatchStats({ userId: userId || '' });

  const isLoading = authLoading || historyLoading || statsLoading;
  const error = historyError || statsError;

  // Authentication check
  if (!authLoading && !userId) {
    return (
      <motion.div
        id="profile-panel-matches"
        role="tabpanel"
        aria-labelledby="profile-tab-matches"
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Match History" description="Your match statistics and history">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Gamepad2 className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Authentication Required
              </h3>
              <p className="text-sm text-gray-600 dark:text-white/60">
                Please sign in to view your match history and statistics
              </p>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <motion.div
        id="profile-panel-matches"
        role="tabpanel"
        aria-labelledby="profile-tab-matches"
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Match Statistics" description="Loading...">
            <MatchStatsGridSkeleton />
          </ProfileSection>
        </motion.div>
        <motion.div variants={variants.fadeInUp(8)}>
          <ProfileSection title="Recent Matches" description="Loading...">
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <MatchCardSkeleton key={i} />
              ))}
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  // Error state
  if (error) {
    return (
      <motion.div
        id="profile-panel-matches"
        role="tabpanel"
        aria-labelledby="profile-tab-matches"
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="space-y-5 sm:space-y-6"
      >
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Match History" description="Failed to load match data">
            <div className="flex flex-col items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center dark:border-red-500/30 dark:bg-red-500/10">
              <AlertTriangle className="h-12 w-12 text-red-500 mb-3 dark:text-red-400" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Failed to load matches</h3>
              <p className="text-sm text-red-600 dark:text-red-400 mb-4">{error}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  refetchHistory();
                  refetchStats();
                }}
                className="rounded-full bg-gray-200 px-6 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
              >
                Try Again
              </motion.button>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  // Empty state
  if (!matchHistory || matchHistory.length === 0) {
    return (
      <motion.div
        id="profile-panel-matches"
        role="tabpanel"
        aria-labelledby="profile-tab-matches"
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="space-y-5 sm:space-y-6"
      >
        {matchStats && (
          <motion.div variants={variants.fadeInUp(6)}>
            <ProfileSection title="Match Statistics" description="Your performance overview">
              <MatchStatsGrid stats={matchStats} />
            </ProfileSection>
          </motion.div>
        )}
        <motion.div variants={variants.fadeInUp(8)}>
          <ProfileSection title="Recent Matches" description="No matches yet">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Gamepad2 className="h-12 w-12 text-gray-300 dark:text-white/20 mb-4" />
              <p className="text-lg font-semibold text-gray-900 dark:text-white">No matches yet</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-white/60">
                Play your first match to see your history here
              </p>
            </div>
          </ProfileSection>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      id="profile-panel-matches"
      role="tabpanel"
      aria-labelledby="profile-tab-matches"
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="space-y-5 sm:space-y-6"
    >
      {/* Stats Grid */}
      {matchStats && (
        <motion.div variants={variants.fadeInUp(6)}>
          <ProfileSection title="Match Statistics" description="Your performance overview">
            <MatchStatsGrid stats={matchStats} />
          </ProfileSection>
        </motion.div>
      )}

      {/* Match History */}
      <motion.div variants={variants.fadeInUp(8)}>
        <ProfileSection title="Recent Matches" description={`${matchHistory.length} matches`}>
          <div className="space-y-3">
            {matchHistory.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </ProfileSection>
      </motion.div>
    </motion.div>
  );
}