import { Suspense, type ReactNode } from 'react';
import { Crown } from 'lucide-react';
import ProfileSidebar, { ProfileMobileRail } from '@/components/(app)/profile/ProfileSidebar';
import ProfileSkeleton from '@/components/(app)/profile/ProfileSkeleton';
import { ProfileProvider } from '@/components/(app)/profile/ProfileContext';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileProvider initialAvatar="/Avatars/Legendary/Drake.png">
        <div className="mx-auto w-full px-3 py-6 sm:px-4 sm:py-8 lg:px-6 xl:px-8">
          <header className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">Profile</h1>
            <AnimatedGradientButton href="/premium" size="md" className="w-full justify-center gap-2 px-6 py-2.5 text-sm sm:w-auto">
              <Crown className="h-4 w-4" aria-hidden />
              Upgrade now
            </AnimatedGradientButton>
          </header>

          <ProfileMobileRail />

          <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
            <div className="hidden lg:block w-72 flex-shrink-0">
              <ProfileSidebar />
            </div>

            <main className="min-w-0 flex-1 overflow-hidden rounded-3xl border border-gray-200 bg-white/95 p-4 shadow-sm dark:border-white/10 dark:bg-[#050816]/95 sm:p-6">
              {children}
            </main>
          </div>
        </div>
      </ProfileProvider>
    </Suspense>
  );
}