import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getRankings } from '@/lib/(app)/rankings/service';
import { getUserRanking, getUserWeeklyChange } from '@/lib/(app)/rankings/userRanking';
import RankingsClient from '@/components/(app)/rankings/RankingsClient';
import StatsSkeleton from '@/components/(app)/rankings/StatsSkeleton';
import RankingsTableSkeleton from '@/components/(app)/rankings/RankingsTableSkeleton';

function RankingsFallback() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="h-8 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
          <div className="mt-2 h-4 w-64 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
        </div>
      </div>
      <StatsSkeleton />
      <div className="space-y-4">
        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-10 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]">
        <div className="border-b border-gray-200 bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 dark:border-white/10 dark:bg-white/5">
          <div className="h-10 w-full animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="border-b border-gray-200 bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 dark:border-white/10 dark:bg-white/5">
          <div className="h-12 w-48 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
        </div>
        <RankingsTableSkeleton rows={10} />
      </div>
    </div>
  );
}

import { cookies } from 'next/headers'

export default async function RankingsPage() {
  // Get authenticated user
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore);
  const { data: authData, error } = await supabase.auth.getUser();
  const user = authData?.user;

  if (error || !user) {
    console.error('Rankings auth error:', error);
    redirect('/login');
  }

  // Check onboarding status
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarding_completed')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile || !profile.onboarding_completed) {
    redirect('/onboarding/profile');
  }

  // Fetch rankings data and user ranking in parallel
  const [rankingsResponse, userRankingResponse, weeklyChangeResponse] = await Promise.all([
    getRankings({
      matchType: 'ranked',
      leaderboardView: 'players',
      timeRange: 'This Season',
      division: 'All Divisions',
      search: '',
      limit: 20,
      offset: 0,
    }),
    getUserRanking(user.id),
    getUserWeeklyChange(user.id),
  ]);

  // If there's an error or no data, still render with empty data
  const initialData = rankingsResponse.data || {
    rankedPlayers: [],
    cashPlayers: [],
    cashTeams: [],
    rankedStats: [],
    cashStats: [],
    totalCount: 0,
    hasMore: false,
  };

  const userRanking = userRankingResponse.data || {
    rank: null,
    division: 'Bronze',
    points: 0,
    trend: 'same',
    change: 0,
    wins: 0,
    losses: 0,
    winRate: 0,
    username: 'New Player',
    avatar: '/Avatars/Default/Avatar1.png',
  };

  const weeklyChange = weeklyChangeResponse.change || 0;

  return (
    <Suspense fallback={<RankingsFallback />}>
      <RankingsClient 
        initialData={initialData} 
        userRanking={userRanking}
        weeklyChange={weeklyChange}
      />
    </Suspense>
  );
}