'use client';

import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import QuickAccessCards from '@/components/(app)/dashboard/QuickAccessCards';
import BattlePassSection from '@/components/(app)/dashboard/BattlePassSection';
import QuickMatchesSection from '@/components/(app)/dashboard/QuickMatchesSection';
import TeamsSection from '@/components/(app)/dashboard/TeamsSection';
import StatsGrid from '@/components/(app)/dashboard/StatsGrid';
import RecentMatches from '@/components/(app)/dashboard/RecentMatches';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { DASHBOARD_ENDPOINT } from '@/constants/api';
import { createClient } from '@/lib/supabase/client';
import type { DashboardData } from '@/lib/(app)/dashboard/service';
import type { Team } from '@/lib/(app)/teams/types';
import type { BattlePassData } from '@/lib/(app)/battle-pass/service';
import type { FavoriteMatch } from '@/lib/(app)/winamatch/service';

export type DashboardClientProps = {
  data: DashboardData;
  teams?: Team[];
  liveMatchCounts?: { winamatch: number; ranked: number };
  battlePassData?: BattlePassData;
  favoriteMatches?: FavoriteMatch[];
};

const fetchDashboardDataClient = async (): Promise<DashboardData> => {
  const response = await fetch(DASHBOARD_ENDPOINT, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch dashboard data (${response.status})`);
  }

  return response.json();
};

export default function DashboardClient({ data, teams = [], liveMatchCounts, battlePassData, favoriteMatches }: DashboardClientProps) {
  const variants = useAccessibleVariants();
  const queryClient = useQueryClient();

  // Supabase Realtime subscriptions for live updates
  useEffect(() => {
    const supabase = createClient();

    // Subscribe to matches table for live match count updates
    const matchesSubscription = supabase
      .channel('dashboard-matches')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'matches' }, (payload) => {
        console.log('[Realtime] Matches change:', payload);
        // Invalidate dashboard query to refetch live match counts
        queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      })
      .subscribe();

    // Subscribe to user_matches for recent matches updates
    const userMatchesSubscription = supabase
      .channel('dashboard-user-matches')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'user_matches' }, (payload) => {
        console.log('[Realtime] New user match:', payload);
        queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      })
      .subscribe();

    // Subscribe to battle_pass_progress updates
    const battlePassSubscription = supabase
      .channel('dashboard-battle-pass')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'battle_pass_progress' }, (payload) => {
        console.log('[Realtime] Battle pass update:', payload);
        queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      })
      .subscribe();

    return () => {
      matchesSubscription.unsubscribe();
      userMatchesSubscription.unsubscribe();
      battlePassSubscription.unsubscribe();
    };
  }, [queryClient]);

  const {
    data: liveDashboardData,
    isFetching,
  } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardDataClient,
    initialData: data,
    staleTime: 60 * 1000,
    // Real-time feel
    refetchOnWindowFocus: true,
    retry: false,
    // Prevent errors from bubbling up to error boundary
    throwOnError: false,
  });

  const dashboardData = liveDashboardData ?? data;

  if (!dashboardData) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-lg text-gray-500 dark:text-white/60">Failed to load dashboard data.</p>
      </div>
    );
  }

  const { quickAccessCards, stats, recentMatches, userName } = dashboardData;
  const greetingName = userName ?? 'Player';

  // Future: Wrap in TanStack Query for client caching, refetching, and mutations.
  // Example: const { data } = useQuery({ queryKey: ['dashboard'], queryFn: getDashboardData });

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Greeting Row */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(12)}
        className="flex flex-wrap items-center justify-between gap-3 px-1 sm:px-0"
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.h1
            variants={variants.fadeInUp(8)}
            className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl lg:text-3xl"
          >
            Hello {greetingName}
          </motion.h1>
        </div>

        <motion.div variants={variants.fadeInUp(12)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
          <AnimatedGradientButton href="/premium" size="md" className="gap-2 px-5 py-2.5 text-sm">
            <Trophy className="h-4 w-4" />
            Upgrade now
          </AnimatedGradientButton>
        </motion.div>
      </motion.div>

      {/* Future backend: Use useMutation from React Query for optimistic updates (e.g., mark achievement complete) */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(15)}
        className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-4 shadow-lg dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18] sm:p-6"
      >
        <div className="pointer-events-none absolute -right-16 -top-10 h-48 w-48 rounded-full bg-winalia-rose/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-winalia-violet/10 blur-3xl" />
        <QuickAccessCards
          cards={quickAccessCards}
          liveMatchCounts={liveMatchCounts}
          containerVariants={variants.staggerItems(0.1)}
          cardVariants={variants.cardEntrance}
        />
      </motion.section>

      <BattlePassSection variant="dark" battlePassData={battlePassData} />

      <QuickMatchesSection favoriteMatches={favoriteMatches} />

      <StatsGrid stats={stats} />

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2 items-stretch">
        <RecentMatches matches={recentMatches} className="h-full" />
        <TeamsSection teams={teams} className="h-full" />
      </div>
    </div>
  );
}