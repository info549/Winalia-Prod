import { cookies } from 'next/headers';

import { DASHBOARD_ENDPOINT } from '@/constants/api';
import {
  achievements as mockAchievements,
  coreStats as mockCoreStats,
  quickAccessCards as mockQuickAccessCards,
  recentMatches as mockRecentMatches,
} from '@/data/(app)/mocks/dashboardMocks';
import type {
  AchievementItem,
  CoreStat,
  QuickAccessCard,
  RecentMatch,
} from '@/data/(app)/mocks/dashboardMocks';
import { dashboardSchema } from '@/types/apiSchemas';
// TODO: Re-add when Supabase is restored
// import { createClient } from '@/lib/supabase/server';

export const revalidate = 60;
// Future: convert to fetch(..., { next: { revalidate: 60 } }) for finer-grained caching control.

type DashboardData = {
  recentMatches: RecentMatch[];
  achievements: AchievementItem[];
  coreStats: CoreStat[];
  quickAccessCards: QuickAccessCard[];
  userName: string;
};

export type { DashboardData };

export async function getDashboardData(): Promise<DashboardData> {
  if (process.env.NODE_ENV === 'development') {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (Math.random() > 0.5) {
      console.log('Simulating stale data revalidation');
    }
  }

  // First, try to get username from Supabase profile
  let userName = 'Player';
  try {
    // TODO: Re-implement when Supabase is restored
    // const supabase = await createClient();
    // const { data: authData, error: authError } = await supabase.auth.getUser();
    // const user = authData?.user;

    // if (authError || !user) {
    //   console.error('Dashboard data auth error:', authError);
    // } else {
    //   const { data: profile } = await supabase
    //     .from('profiles')
    //     .select('username, display_name')
    //     .eq('id', user.id)
    //     .maybeSingle();

    //   if (profile) {
    //     userName = profile.display_name || profile.username || 'Player';
    //   }
    // }
  } catch (profileError) {
    console.error('Failed to fetch profile for username:', profileError);
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    const response = await fetch(DASHBOARD_ENDPOINT, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch dashboard data (${response.status})`);
    }

    const json = await response.json();
    const parsed = dashboardSchema.safeParse(json);

    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => issue.message).join(', ');
      throw new Error(`Invalid dashboard response: ${issues}`);
    }

    return parsed.data;
  } catch (error) {
    console.error('getDashboardData error', error);

    // Fallback to static mocks so the dashboard remains usable during backend outages.
    return {
      recentMatches: mockRecentMatches,
      achievements: mockAchievements,
      coreStats: mockCoreStats,
      quickAccessCards: mockQuickAccessCards,
      userName,
    };
  }
}