'use client';

import type React from 'react';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  PlayCircle,
  ShoppingBag,
  Trophy,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  isDesktop: boolean;
  sidebarHovered: boolean;
  setSidebarHovered: (value: boolean) => void;
};

const primaryNav = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Teams', href: '/teams', icon: Users },
  { label: 'Shop', href: '/shop', icon: ShoppingBag },
  { label: 'Wallet', href: '/wallet', icon: Wallet },
];

const secondaryNav = [
  { label: 'Leaderboard', href: '/rankings', icon: Trophy },
  { label: 'Watch', href: '/watch', icon: PlayCircle },
];

const sidebarQuickLinks = [
  { label: 'WinaMatch', href: '/winamatch', icon: Zap, iconClass: 'text-winalia-rose' },
  { label: 'Ranked', href: '/ranked', icon: Trophy, iconClass: 'text-winalia-violet' },
];

export default function Sidebar({
  isOpen,
  onClose,
  isDesktop,
  sidebarHovered,
  setSidebarHovered,
}: SidebarProps) {
  const pathname = usePathname();
  const sidebarWidth = sidebarHovered && isDesktop ? 220 : 88;
  const showLabels = sidebarHovered && isDesktop;
  const asideRef = useRef<HTMLElement | null>(null);
  const focusableSelectors = 'a[href], button:not([disabled])';

  useEffect(() => {
    if (!isDesktop && isOpen && asideRef.current) {
      const focusable = asideRef.current.querySelectorAll<HTMLElement>(focusableSelectors);
      focusable[0]?.focus();
    }
  }, [isDesktop, isOpen]);

  const handleMobileKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (isDesktop) return;
    if (!asideRef.current) return;

    if (event.key === 'Escape') {
      onClose();
      return;
    }

    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

    event.preventDefault();
    const focusable = Array.from(asideRef.current.querySelectorAll<HTMLElement>(focusableSelectors));
    if (focusable.length === 0) return;
    const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);

    if (event.key === 'Home') {
      focusable[0]?.focus();
      return;
    }

    if (event.key === 'End') {
      focusable[focusable.length - 1]?.focus();
      return;
    }

    const nextIndex =
      event.key === 'ArrowDown'
        ? (currentIndex + 1 + focusable.length) % focusable.length
        : (currentIndex - 1 + focusable.length) % focusable.length;

    focusable[nextIndex]?.focus();
  };

  return (
    <aside
      ref={asideRef}
      style={{
        width: isDesktop ? sidebarWidth : isOpen ? 240 : 0,
        transition: 'width 200ms ease, transform 300ms ease',
      }}
      className={`fixed top-0 lg:top-1/2 left-0 z-50 max-h-screen overflow-y-auto overflow-x-hidden rounded-3xl border border-gray-200 bg-white py-3 shadow-2xl dark:border-white/10 dark:bg-[#040711]/95 dark:backdrop-blur-2xl transform lg:-translate-y-1/2 sm:py-5 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } lg:z-20`}
      onMouseEnter={() => isDesktop && setSidebarHovered(true)}
      onMouseLeave={() => isDesktop && setSidebarHovered(false)}
      onKeyDown={handleMobileKeyDown}
      role="navigation"
      aria-label="Sidebar navigation"
    >
      <div className="flex flex-col items-stretch">
        <div className="flex w-full flex-col items-center gap-3 px-3">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-white/5 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>

          <div className={`flex w-full flex-col gap-1.5 ${showLabels ? '' : 'items-center'}`}>
            {sidebarQuickLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  aria-label={link.label}
                  className={`group relative flex items-center rounded-2xl border transition ${
                    showLabels ? 'w-full justify-start gap-3 px-3 py-2 text-sm' : 'h-10 w-10 justify-center'
                  } ${
                    isActive
                      ? 'border-winalia-violet/30 bg-winalia-violet/10 text-winalia-violet dark:border-white/30 dark:bg-white/10 dark:text-white'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300 hover:text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/20 dark:hover:text-white'
                  }`}
                >
                  <div className={`flex items-center ${showLabels ? 'gap-2' : ''}`}>
                    <Icon className={`h-5 w-5 ${link.iconClass}`} aria-hidden="true" focusable="false" />
                    <span
                      className="overflow-hidden whitespace-nowrap font-semibold"
                      style={{
                        maxWidth: showLabels ? 140 : 0,
                        opacity: showLabels ? 1 : 0,
                        marginLeft: showLabels ? 4 : 0,
                        transition: 'max-width 180ms ease, opacity 160ms ease, margin-left 160ms ease',
                      }}
                      aria-hidden={!showLabels}
                    >
                      {link.label}
                    </span>
                  </div>
                  {!showLabels && (
                    <span className="pointer-events-none absolute left-14 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700 opacity-0 shadow-lg transition group-hover:opacity-100 dark:border-white/10 dark:bg-[#0b0f1c] dark:text-white">
                      {link.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="h-px w-9 bg-gray-200 dark:bg-white/10" />
        </div>

        <div className="mt-2 flex w-full flex-col gap-2 px-3">
          <nav className={`flex w-full flex-col gap-2 ${showLabels ? 'items-stretch' : 'items-center'}`}>
            {primaryNav.map((link) => {
              const Icon = link.icon;
              const isActive = pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  aria-label={`Go to ${link.label}`}
                  className={`group relative flex items-center rounded-2xl border transition ${
                    showLabels ? 'w-full justify-start gap-3 px-3 py-2' : 'h-11 w-11 justify-center'
                  } ${
                    isActive
                      ? 'border-winalia-violet/30 bg-winalia-violet/10 text-winalia-violet dark:border-white/30 dark:bg-white/10 dark:text-white'
                      : 'border-transparent bg-gray-50 text-gray-500 hover:border-gray-200 hover:text-gray-900 dark:bg-white/5 dark:text-white/60 dark:hover:border-white/20 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" focusable="false" />
                  <span
                    className="overflow-hidden whitespace-nowrap text-sm font-semibold text-gray-700 dark:text-white/90"
                    style={{
                      maxWidth: showLabels ? 160 : 0,
                      opacity: showLabels ? 1 : 0,
                      marginLeft: showLabels ? 8 : 0,
                      transition: 'max-width 180ms ease, opacity 160ms ease, margin-left 160ms ease',
                    }}
                    aria-hidden={!showLabels}
                  >
                    {link.label}
                  </span>
                  {!showLabels && (
                    <span className="pointer-events-none absolute left-14 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700 opacity-0 shadow-lg transition group-hover:opacity-100 dark:border-white/10 dark:bg-[#0b0f1c] dark:text-white">
                      {link.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={`mt-3 flex w-full flex-col gap-2 px-3 ${showLabels ? 'items-stretch pb-2' : 'items-center'}`}>
          <div className="flex w-full justify-center">
            <div className="h-px w-9 bg-gray-200 dark:bg-white/10" />
          </div>
          {secondaryNav.map((link) => {
            const Icon = link.icon;
            const isActive = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                aria-label={link.label}
                className={`group relative flex items-center rounded-2xl border transition ${
                  showLabels ? 'w-full justify-start gap-3 px-3 py-2' : 'h-11 w-11 justify-center'
                } ${
                  isActive
                    ? 'border-winalia-violet/30 bg-winalia-violet/10 text-winalia-violet dark:border-white/30 dark:bg-white/10 dark:text-white'
                    : 'border-transparent bg-gray-50 text-gray-500 hover:border-gray-200 hover:text-gray-900 dark:bg-white/5 dark:text-white/60 dark:hover:border-white/15 dark:hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" focusable="false" />
                <span
                  className="overflow-hidden whitespace-nowrap text-sm font-semibold text-gray-700 dark:text-white/90"
                  style={{
                    maxWidth: showLabels ? 160 : 0,
                    opacity: showLabels ? 1 : 0,
                    marginLeft: showLabels ? 8 : 0,
                    transition: 'max-width 180ms ease, opacity 160ms ease, margin-left 160ms ease',
                  }}
                  aria-hidden={!showLabels}
                >
                  {link.label}
                </span>
                {!showLabels && (
                  <span className="pointer-events-none absolute left-14 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700 opacity-0 shadow-lg transition group-hover:opacity-100 dark:border-white/10 dark:bg-[#0b0f1c] dark:text-white">
                    {link.label}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
