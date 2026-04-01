import { Suspense, type ReactNode } from 'react';
import SettingsSidebar from '@/components/(app)/settings/SettingsSidebar';
import SettingsSkeleton from '@/components/(app)/settings/SettingsSkeleton';

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <div className="mx-auto w-full">
        <header className="mb-6 space-y-1 sm:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">Account Settings</h1>
          <p className="text-sm text-gray-500 dark:text-white/60 sm:text-base">
            Manage your account preferences and security.
          </p>
        </header>

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          {/* Sidebar - full width on mobile, fixed column on desktop */}
          <div className="w-full lg:w-72 lg:flex-shrink-0">
            <SettingsSidebar />
          </div>

          {/* Main content */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </Suspense>
  );
}