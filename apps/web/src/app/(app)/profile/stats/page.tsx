'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import StatsGrid from '@/components/(app)/dashboard/StatsGrid';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useProfileStats } from '@/hooks/(app)/stats/useProfileStats';
import { createClient } from '@/lib/supabase/client';

export default function StatsPage() {
  const variants = useAccessibleVariants();
  
  // Get actual user ID from auth
  const [userId, setUserId] = useState<string | null>(null);
  
  useEffect(() => {
    const getUserId = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    
    getUserId();
  }, []);
  
  const { stats, isLoading, error, refresh } = useProfileStats(userId || '');

  console.log('[Stats Page] Stats from hook:', stats);
  console.log('[Stats Page] Loading:', isLoading);
  console.log('[Stats Page] Error:', error);
  console.log('[Stats Page] User ID:', userId);

  // Build stats grid data from hook result - 100% API dependent
  const statsGridData = stats ? [
    {
      label: 'Matches played',
      value: stats.overview.matchesPlayed.toString(),
      delta: stats.overview.matchesPlayed > 0 ? 'Played' : 'None',
      helper: 'Total matches',
      progress: Math.min(stats.overview.matchesPlayed * 10, 100), // Scale: 10 matches = 100%
      iconName: 'Gamepad2',
      sparklineData: [stats.overview.matchesPlayed],
    },
    {
      label: 'Total Wins',
      value: stats.overview.wins.toString(),
      delta: stats.overview.wins > 0 ? 'Won' : 'None',
      helper: 'Total victories',
      progress: stats.overview.matchesPlayed > 0 ? (stats.overview.wins / stats.overview.matchesPlayed) * 100 : 0,
      iconName: 'Trophy',
      sparklineData: [stats.overview.wins],
    },
    {
      label: 'Win Rate',
      value: `${stats.overview.winRate.toFixed(1)}%`,
      delta: stats.overview.winRate > 0 ? 'Calculated' : 'N/A',
      helper: 'Win percentage',
      progress: stats.overview.winRate,
      iconName: 'TrendingUp',
      sparklineData: [stats.overview.winRate],
    },
    {
      label: 'Win Streak',
      value: stats.overview.currentStreak.toString(),
      delta: stats.overview.currentStreak > 0 ? 'Active' : 'None',
      helper: 'Current streak',
      progress: Math.min(stats.overview.currentStreak * 25, 100), // Scale: 4 streak = 100%
      iconName: 'TrendingUp',
      sparklineData: [stats.overview.currentStreak],
    },
  ] : [];

  // Secondary stats - 100% API dependent
  const secondaryStatCards = stats ? [
    {
      label: 'Total Kills',
      value: stats.overview.totalKills.toString(),
      helper: 'All time kills',
      delta: stats.overview.avgKills > 0 ? `Avg: ${stats.overview.avgKills.toFixed(1)}` : 'None',
      progress: Math.min(stats.overview.totalKills / 50, 100), // Scale: 50 kills = 100%
      iconName: 'TrendingUp',
      sparklineData: [stats.overview.totalKills],
    },
    {
      label: 'Avg Kills',
      value: stats.overview.avgKills.toFixed(1),
      helper: 'Per match average',
      delta: stats.overview.avgKills > 0 ? 'Calculated' : 'None',
      progress: Math.min(stats.overview.avgKills * 10, 100), // Scale: 10 kills = 100%
      iconName: 'TrendingUp',
      sparklineData: [stats.overview.avgKills],
    },
    {
      label: 'Recent Match',
      value: stats.recentPerformance.length > 0 ? stats.recentPerformance[0].match : 'No matches',
      helper: stats.recentPerformance.length > 0 ? 'Last result' : 'No data',
      delta: stats.recentPerformance.length > 0 ? stats.recentPerformance[0].result : 'N/A',
      progress: stats.recentPerformance.length > 0 ? (stats.recentPerformance[0].result === 'Win' ? 100 : 0) : 0,
      iconName: 'TrendingUp',
      sparklineData: stats.recentPerformance.length > 0 ? [stats.recentPerformance[0].kills] : [0],
    },
  ] : [];

  return (
    <motion.div
      id="profile-panel-stats"
      role="tabpanel"
      aria-labelledby="profile-tab-stats"
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-6"
    >
      {/* Error State */}
      {error && (
        <motion.div variants={variants.fadeInUp(5)} className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Failed to load stats</p>
              <p className="mt-1 text-xs text-gray-600 dark:text-white/70">{error.message}</p>
            </div>
            <button
              onClick={() => refresh()}
              className="rounded-lg bg-red-500/20 px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-red-500/30 dark:text-white"
            >
              Retry
            </button>
          </div>
        </motion.div>
      )}

      {/* Stats Grid */}
      <motion.div variants={variants.fadeInUp(6)}>
        {isLoading ? (
          <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 animate-pulse rounded-xl bg-gray-200 dark:bg-white/5" />
              ))}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 animate-pulse rounded-xl bg-gray-200 dark:bg-white/5" />
              ))}
            </div>
          </div>
        ) : stats ? (
          <StatsGrid stats={statsGridData} extraStats={secondaryStatCards} hideLink />
        ) : null}
      </motion.div>
    </motion.div>
  );
}