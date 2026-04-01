import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import DashboardSkeleton from '@/components/(app)/dashboard/DashboardSkeleton';
import DashboardBoundary from '@/components/(app)/dashboard/DashboardBoundary';
import DashboardClient from '@/components/(app)/dashboard/DashboardClient';
import { createClient } from '@/lib/supabase/server';
import { getDashboardData, getLiveMatchCounts } from '@/lib/(app)/dashboard/service';
import { getTeamsData } from '@/lib/(app)/teams/service';
import { getBattlePassData } from '@/lib/(app)/battle-pass/service';
import { getFavoriteMatches } from '@/lib/(app)/winamatch/service';

async function DashboardContent() {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    if (!supabase || typeof supabase.from !== 'function') {
      throw new Error('Failed to create Supabase client');
    }

    const { data: authData, error } = await supabase.auth.getUser();
    const user = authData?.user;

    if (error || !user) {
      console.error('Dashboard auth error:', error);
      redirect('/login');
    }

  // TODO: Re-enable onboarding check after profile schema is set up
  // Temporarily disabled to prevent 404 redirects during development
  /*
  // Check onboarding status
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarding_completed')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile || !profile.onboarding_completed) {
    redirect('/onboarding/profile');
  }
  */

  // Fetch all dashboard data in parallel
  const [dashboardData, teamsData, liveCounts, battlePassData, favoriteMatches] = await Promise.all([
    getDashboardData(user.id, supabase),
    getTeamsData(supabase),
    getLiveMatchCounts(supabase),
    getBattlePassData(user.id, supabase),
    getFavoriteMatches(supabase, user.id),
  ]);

  // Extract user's team from teams data
  const myTeam = teamsData.myTeam;
  const teams = myTeam ? [myTeam] : [];

  return (
    <DashboardClient 
      data={dashboardData} 
      teams={teams} 
      liveMatchCounts={liveCounts}
      battlePassData={battlePassData}
      favoriteMatches={favoriteMatches}
    />
  );
  } catch (error) {
    console.error('[Dashboard] Error:', error);
    throw error;
  }
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardBoundary>
        <DashboardContent />
      </DashboardBoundary>
    </Suspense>
  );
}