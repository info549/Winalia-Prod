'use client';

import { Suspense, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Sidebar from '@/components/(app)/layout/Sidebar';
import TopHeader from '@/components/(app)/layout/TopHeader';
import MobileNavBar from '@/components/(app)/layout/MobileNavBar';
import MobileMenuDrawer from '@/components/(app)/layout/MobileMenuDrawer';
import MobileOngoingMatchesSheet, {
  MOCK_ONGOING_MATCHES,
} from '@/components/(app)/layout/MobileOngoingMatchesSheet';
import PlayNowModal from '@/components/(app)/shared-modals/PlayNowModal';
import CreateMatchModal from '@/components/(app)/winamatch/CreateMatchModal';
import { useIsMobile } from '@/components/ui/use-mobile';
import { PlayerProfileProvider } from '@/components/(app)/player-profile/PlayerProfileProvider';

type TopHeaderSkeletonProps = {
  shouldReduceMotion?: boolean;
};

function TopHeaderSkeleton({ shouldReduceMotion }: TopHeaderSkeletonProps) {
  const pulseClass = shouldReduceMotion ? '' : 'pulse ';

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-md dark:bg-[#05060a]/80">
      <div className="px-3 py-2 sm:px-4 sm:py-3 lg:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex flex-1 justify-start">
            <div className={`${pulseClass}h-8 w-8 rounded-full bg-gray-200 dark:bg-white/10 sm:h-10 sm:w-10`} />
          </div>
          <div className="flex flex-none justify-center">
            <div className={`${pulseClass}h-10 w-32 rounded-full bg-gray-200 dark:bg-white/10 sm:w-40`} />
          </div>
          <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2">
            <div className={`${pulseClass}h-8 w-8 rounded-full bg-gray-200 dark:bg-white/10 sm:h-10 sm:w-10`} />
            <div className={`${pulseClass}h-8 w-8 rounded-full bg-gray-200 dark:bg-white/10 sm:h-10 sm:w-10`} />
            <div className={`${pulseClass}h-8 w-8 rounded-full bg-gray-200 dark:bg-white/10 sm:h-10 sm:w-10`} />
            <div className={`${pulseClass}h-8 w-8 rounded-full bg-gray-200 dark:bg-white/10 sm:h-10 sm:w-10`} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [playNowOpen, setPlayNowOpen] = useState(false);
  const [matchesSheetOpen, setMatchesSheetOpen] = useState(false);
  const [createMatchOpen, setCreateMatchOpen] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const [queryClient] = useState(() => new QueryClient());
  const reducedMotionPreference = useReducedMotion();
  const shouldReduceMotion = reducedMotionPreference ?? false;

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      setSidebarHovered(false);
    }
  }, [isDesktop]);

  const sidebarWidth = sidebarHovered && isDesktop ? 220 : 88;

  const unreadCount = 3;

  return (
    <QueryClientProvider client={queryClient}>
      <PlayerProfileProvider>
        <div className="min-h-screen bg-white text-gray-900 dark:bg-[#05060a] dark:text-slate-100">
        <Suspense fallback={<TopHeaderSkeleton shouldReduceMotion={shouldReduceMotion} />}>
          <TopHeader pathname={pathname ?? '/'} unreadCount={unreadCount} onToggleSidebar={toggleSidebar} />
        </Suspense>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm dark:bg-black/60 lg:hidden"
            onClick={toggleSidebar}
          ></div>
        )}

        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={toggleSidebar}
          isDesktop={isDesktop}
          sidebarHovered={sidebarHovered}
          setSidebarHovered={setSidebarHovered}
        />

        {/* Main Content */}
        <main
          className={`pt-20 transition-[padding] duration-300 sm:pt-24 lg:pt-28 lg:pl-24 ${isMobile ? 'pb-24' : ''}`}
          style={{
            paddingLeft: isDesktop ? `${sidebarWidth + 24}px` : undefined,
            paddingBottom: isMobile ? 'calc(6rem + env(safe-area-inset-bottom, 0px))' : undefined,
          }}
        >
          <div className="p-3 sm:p-4 lg:p-6 xl:p-8">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Nav */}
        {isMobile && (
          <MobileNavBar
            onOpenMenu={() => setMenuDrawerOpen(true)}
            onPlayNow={() => setPlayNowOpen(true)}
            onToggleMatches={() => setMatchesSheetOpen(true)}
          />
        )}

        {/* Mobile Menu Drawer */}
        {isMobile && (
          <MobileMenuDrawer
            open={menuDrawerOpen}
            onClose={() => setMenuDrawerOpen(false)}
          />
        )}

        {/* Mobile Play Now Modal */}
        <PlayNowModal
          open={playNowOpen}
          onClose={() => setPlayNowOpen(false)}
          onCreateMatch={() => setCreateMatchOpen(true)}
        />

        {/* Create Match Modal */}
        <CreateMatchModal
          open={createMatchOpen}
          onClose={() => setCreateMatchOpen(false)}
          onCreate={(matchData) => {
            console.log('Creating match:', matchData);
            setCreateMatchOpen(false);
          }}
        />

        {/* Mobile Ongoing Matches Sheet */}
        <MobileOngoingMatchesSheet
          open={matchesSheetOpen}
          onClose={() => setMatchesSheetOpen(false)}
          matches={MOCK_ONGOING_MATCHES}
        />
      </div>
      </PlayerProfileProvider>
    </QueryClientProvider>
  );
}