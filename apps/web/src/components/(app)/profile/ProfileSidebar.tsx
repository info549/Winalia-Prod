'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Network,
  Package,
  Share2,
  Sparkles,
} from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useProfileContext } from '@/components/(app)/profile/ProfileContext';

export const PROFILE_TABS = [
  { key: 'battle-pass', label: 'Battle Pass', href: '/profile/battle-pass', icon: Sparkles },
  { key: 'inventory', label: 'Inventory', href: '/profile/inventory', icon: Package },
  { key: 'stats', label: 'Your stats', href: '/profile/stats', icon: BarChart3 },
  { key: 'matches', label: 'Your matches', href: '/profile/matches', icon: Gamepad2 },
  { key: 'referrals', label: 'Referrals', href: '/profile/referrals', icon: Share2 },
  { key: 'affiliates', label: 'Affiliates', href: '/profile/affiliates', icon: Network },
] as const;

export type ProfileTabKey = (typeof PROFILE_TABS)[number]['key'];

export type ProfileSidebarProps = {
  className?: string;
};

/* ─── Shared hook: resolve active tab from pathname ─── */
function useActiveTab(activeTab?: ProfileTabKey) {
  const pathname = usePathname();
  const matchedTab =
    PROFILE_TABS.find((tab) => pathname === tab.href || pathname?.startsWith(`${tab.href}/`))?.key;
  return activeTab ?? matchedTab;
}

/* ─── Keyboard handler factory ─── */
function makeKeyHandler(orientation: 'horizontal' | 'vertical') {
  const prev = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
  const next = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';

  return (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { key } = event;
    if (![prev, next, 'Home', 'End', 'Enter', ' '].includes(key)) return;

    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'),
    );
    if (!tabs.length) return;

    const currentIndex = tabs.indexOf(document.activeElement as HTMLElement);

    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      (document.activeElement as HTMLElement | null)?.click?.();
      return;
    }

    event.preventDefault();

    if (key === 'Home') { tabs[0]?.focus(); return; }
    if (key === 'End') { tabs[tabs.length - 1]?.focus(); return; }

    const delta = key === next ? 1 : -1;
    const nextIndex = (currentIndex + delta + tabs.length) % tabs.length;
    tabs[nextIndex]?.focus();
  };
}

/* ─── Mobile horizontal rail (<lg) ─── */
export function ProfileMobileRail({ activeTab }: { activeTab?: ProfileTabKey }) {
  const currentActiveKey = useActiveTab(activeTab);
  const pathname = usePathname();
  const { avatar, displayName: profileDisplayName } = useProfileContext();
  const handleKeyDown = makeKeyHandler('horizontal');

  const isProfileHome = pathname === '/profile';

  // Scroll state management
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [showLeftFade, setShowLeftFade] = React.useState(false);
  const [showRightFade, setShowRightFade] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const isAtStart = scrollLeft <= 5;
    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 5;

    setShowLeftFade(!isAtStart);
    setShowRightFade(!isAtEnd);
  }, []);

  React.useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);

    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    const cardWidth = 200; // Approximate card width
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <nav
      className="mb-4 block lg:hidden"
      aria-label="Profile navigation"
    >
      {/* Helper text with chevrons */}
      <div className="mb-2 flex items-center justify-center gap-2 px-3 text-xs text-gray-500 dark:text-white/50 sm:px-4">
        <ChevronLeft className="h-3 w-3" aria-hidden="true" />
        <span>Swipe to explore sections</span>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
      </div>

      {/* Scroll container with arrow controls */}
      <div className="relative">

        {/* Left scroll button */}
        {showLeftFade && (
          <button
            type="button"
            onClick={() => scrollByCard('left')}
            aria-label="Scroll left to previous sections"
            className="absolute left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60 dark:border-white/10 dark:bg-[#0a0e1a]/95 dark:text-white/80 dark:hover:bg-[#0a0e1a]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {/* Right scroll button */}
        {showRightFade && (
          <button
            type="button"
            onClick={() => scrollByCard('right')}
            aria-label="Scroll right to next sections"
            className="absolute right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60 dark:border-white/10 dark:bg-[#0a0e1a]/95 dark:text-white/80 dark:hover:bg-[#0a0e1a]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {/* Scrollable tabs */}
        <div
          ref={scrollRef}
          className="-mx-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3 pb-1 scrollbar-none sm:-mx-4 sm:px-4"
          role="tablist"
          aria-orientation="horizontal"
          onKeyDown={handleKeyDown}
          onScroll={updateScrollState}
        >
          {/* 01 — Your Profile hero card */}
          <Link
            href="/profile"
            role="tab"
            id="profile-mobile-tab-overview"
            aria-selected={isProfileHome}
            className="flex shrink-0 snap-center items-center gap-3 rounded-2xl bg-gradient-to-r from-winalia-violet/90 via-winalia-rose/90 to-orange-500/80 px-4 py-3 text-white shadow-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">
              01
            </span>
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white/10">
              {avatar ? (
                <Image src={avatar} alt="Avatar" fill sizes="40px" className="object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-white">
                  {profileDisplayName?.charAt(0)?.toUpperCase() ?? '?'}
                </div>
              )}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold leading-tight">{profileDisplayName || 'Your Profile'}</p>
              <p className="text-[11px] text-white/70">Profile overview</p>
            </div>
          </Link>

          {/* 02+ — Tab items */}
          {PROFILE_TABS.map((tab, index) => {
            const isActive = currentActiveKey === tab.key;
            const tabId = `profile-mobile-tab-${tab.key}`;
            const panelId = `profile-panel-${tab.key}`;
            const badge = String(index + 2).padStart(2, '0');

            return (
              <Link
                key={tab.key}
                href={tab.href}
                prefetch={true}
                role="tab"
                id={tabId}
                aria-selected={isActive}
                aria-controls={panelId}
                className={`flex shrink-0 snap-center items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60 ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-md'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-winalia-violet/40 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:border-winalia-violet/40 dark:hover:bg-white/10'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-white/50'
                  }`}
                >
                  {badge}
                </span>
                <span className="whitespace-nowrap tracking-tight">{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

/* ─── Desktop vertical sidebar (lg+) ─── */
export default function ProfileSidebar({ className, activeTab }: ProfileSidebarProps & { activeTab?: ProfileTabKey }) {
  const variants = useAccessibleVariants();
  const { avatar, displayName: profileDisplayName } = useProfileContext();
  const currentActiveKey = useActiveTab(activeTab);
  const handleKeyDown = makeKeyHandler('vertical');

  return (
    <aside
      className={
        className ??
        'hidden lg:block w-full max-w-xs rounded-3xl border border-gray-200 bg-white/95 p-3 shadow-lg dark:border-white/10 dark:bg-[#050816]/95'
      }
      aria-label="Profile navigation"
    >
      <motion.div
        variants={variants.fadeInUp(4)}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.01, boxShadow: '0 18px 40px rgba(0,0,0,0.18)' }}
        whileTap={{ scale: 0.995 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="relative mb-3 rounded-2xl bg-gradient-to-r from-winalia-violet/90 via-winalia-rose/90 to-orange-500/80 p-3 text-white shadow-md"
        role="group"
        aria-labelledby="profile-hero-title"
      >
        <Link
          href="/profile"
          className="flex w-full items-center gap-3 rounded-xl px-1 py-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          aria-label="Open profile overview"
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white/10 shadow-inner">
            <span
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),rgba(255,255,255,0))]" 
              aria-hidden
            />
            {avatar ? (
              <Image src={avatar} alt="Current avatar" fill sizes="56px" className="object-cover" />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center text-xl font-semibold text-white">
                {profileDisplayName?.charAt(0)?.toUpperCase() ?? '?'}
              </div>
            )}
          </div>
          <div className="flex-1 text-left">
            <p id="profile-hero-title" className="text-lg font-semibold leading-tight">
              {profileDisplayName || 'Your Profile'}
            </p>
            <p className="text-sm text-white/80">Profile overview</p>
          </div>
        </Link>
      </motion.div>

      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-2"
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={handleKeyDown}
      >
        {PROFILE_TABS.map((tab, index) => {
          const isActive = currentActiveKey ? currentActiveKey === tab.key : false;
          const tabId = `profile-tab-${tab.key}`;
          const panelId = `profile-panel-${tab.key}`;

          return (
            <motion.div
              key={tab.key}
              variants={variants.fadeInUp(6 + index * 2)}
              className="w-full"
            >
              <Link
                href={tab.href}
                prefetch={true}
                role="tab"
                id={tabId}
                aria-selected={isActive}
                aria-controls={panelId}
                className="block focus:outline-none"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex w-full flex-col rounded-2xl border px-4 py-3 text-left transition-all ${
                    isActive
                      ? 'border-transparent bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-md'
                      : 'border-gray-200 bg-white text-gray-900 hover:border-winalia-violet/40 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-winalia-violet/40 dark:hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <tab.icon className="h-4 w-4" aria-hidden />
                    <span className="text-sm font-semibold tracking-tight">{tab.label}</span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </aside>
  );
}
