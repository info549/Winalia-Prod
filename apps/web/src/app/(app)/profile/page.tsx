import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { getCurrentProfile } from '@/lib/(app)/profile/service';
import type { UserProfile } from '@/types/profile';
import ProfileOverview from '@/components/(app)/profile/ProfileOverview';
import ProfileOverviewSkeleton from '@/components/(app)/profile/ProfileOverviewSkeleton';
import { AlertTriangle } from 'lucide-react';

async function ProfileContent() {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    // Get current user profile using direct database access
    const profile = await getCurrentProfile(supabase);
    
    if (!profile) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Profile Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Unable to load your profile information.
          </p>
        </div>
      );
    }

    return <ProfileOverview profile={profile} />;
    
  } catch (error) {
    console.error('[Profile Page] Error loading profile:', error);
    
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Error Loading Profile
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          There was an error loading your profile. Please try again later.
        </p>
      </div>
    );
  }
}

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  
  // Check authentication
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect('/login');
  }

  return (
    <div
      id="profile-panel-overview"
      role="tabpanel"
      aria-labelledby="profile-tab-overview"
      className="space-y-6"
    >
      <Suspense fallback={<ProfileOverviewSkeleton />}>
        <ProfileContent />
      </Suspense>
    </div>
  );
}
