'use client';

import { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  X,
  Home,
  BarChart2,
  Users,
  ShoppingBag,
  Wallet,
  PlayCircle,
  Crown,
  Swords,
  Trophy,
} from 'lucide-react';

export type MobileMenuDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const QUICK_ACTIONS = [
  { label: 'Matches', href: '/winamatch', icon: Swords, color: 'from-winalia-rose to-pink-500' },
  { label: 'Ranked', href: '/ranked', icon: Trophy, color: 'from-winalia-violet to-indigo-500' },
] as const;

const NAV_LINKS = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Leaderboard', href: '/rankings', icon: BarChart2 },
  { label: 'Team', href: '/teams', icon: Users },
  { label: 'Shop', href: '/shop', icon: ShoppingBag },
  { label: 'Wallet', href: '/wallet', icon: Wallet },
  { label: 'Watch', href: '/watch', icon: PlayCircle },
  { label: 'Premium', href: '/premium', icon: Crown },
] as const;

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

const drawerVariants = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 380, damping: 36 },
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.06 + i * 0.035, duration: 0.25, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/');

  // Focus trap + ESC
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      requestAnimationFrame(() => closeButtonRef.current?.focus());
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, handleKeyDown]);

  // Close on route change
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const content = (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-y-0 left-0 z-[61] flex w-72 flex-col overflow-hidden bg-white shadow-2xl dark:bg-[#0a0e1a]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-[env(safe-area-inset-top,12px)] pb-3">
              <span className="text-base font-bold text-gray-900 dark:text-white">Menu</span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="rounded-full border border-gray-200 p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-white/10 dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick action pills */}
            <div className="flex gap-2.5 px-5 pb-4">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${action.color} px-4 py-2.5 text-sm font-bold text-white shadow-md transition-shadow hover:shadow-lg`}
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </Link>
                );
              })}
            </div>

            {/* Divider */}
            <div className="mx-5 h-px bg-gray-100 dark:bg-white/5" />

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-3" aria-label="Main navigation">
              <ul className="space-y-0.5">
                {NAV_LINKS.map((link, i) => {
                  const Icon = link.icon;
                  const active = isActive(link.href);
                  const isPremium = link.href === '/premium';

                  return (
                    <motion.li
                      key={link.href}
                      custom={i}
                      variants={linkVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                          isPremium
                            ? active
                              ? 'bg-winalia-rose/10 text-winalia-rose dark:bg-winalia-rose/15'
                              : 'text-winalia-rose hover:bg-winalia-rose/10 dark:text-winalia-rose dark:hover:bg-winalia-rose/15'
                            : active
                            ? 'bg-winalia-violet/10 text-winalia-violet dark:bg-winalia-violet/15'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 flex-shrink-0 transition-colors ${
                            isPremium
                              ? 'text-winalia-rose'
                              : active
                              ? 'text-winalia-violet'
                              : 'text-gray-400 group-hover:text-gray-600 dark:text-white/40 dark:group-hover:text-white/70'
                          }`}
                        />
                        {link.label}
                        {active && (
                          <span className={`ml-auto h-1.5 w-1.5 rounded-full ${isPremium ? 'bg-winalia-rose' : 'bg-winalia-violet'}`} />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom safe-area spacer so links aren't obscured by the bottom nav */}
            <div
              className="shrink-0"
              style={{ height: 'calc(5rem + env(safe-area-inset-bottom, 0px))' }}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  if (typeof window === 'undefined') return null;
  return createPortal(content, document.body);
}
