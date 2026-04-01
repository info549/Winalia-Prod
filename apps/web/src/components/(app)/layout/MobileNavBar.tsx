'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, Gamepad2, Trophy, Radio, Plus } from 'lucide-react';

export type MobileNavBarProps = {
  onOpenMenu: () => void;
  onPlayNow: () => void;
  onToggleMatches: () => void;
};

const NAV_ITEMS = [
  { id: 'menu', label: 'Menu', icon: Menu, action: 'menu' as const },
  { id: 'cash', label: 'WinaMatch', icon: Gamepad2, href: '/winamatch' },
  { id: 'play', label: 'Play', icon: Plus, action: 'playNow' as const },
  { id: 'ranked', label: 'Ranked', icon: Trophy, href: '/ranked' },
  { id: 'matches', label: 'Matches', icon: Radio, action: 'matches' as const },
] as const;

function MobileNavBar({ onOpenMenu, onPlayNow, onToggleMatches }: MobileNavBarProps) {
  const pathname = usePathname();

  const handleAction = (item: (typeof NAV_ITEMS)[number]) => {
    if ('action' in item && item.action) {
      switch (item.action) {
        case 'menu':
          onOpenMenu();
          break;
        case 'playNow':
          onPlayNow();
          break;
        case 'matches':
          onToggleMatches();
          break;
      }
    }
  };

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if ('href' in item && item.href) {
      return pathname?.startsWith(item.href);
    }
    return false;
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
      role="navigation"
      aria-label="Mobile navigation"
    >
      {/* Glassmorphism bar */}
      <div
        className="mx-2 mb-2 rounded-2xl border border-gray-200/60 bg-white/80 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0e1a]/85 dark:shadow-[0_-4px_24px_rgba(0,0,0,0.4)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="flex items-center justify-around px-1 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            const isPlayButton = item.id === 'play';

            // Play Now — primary circle CTA
            if (isPlayButton) {
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleAction(item)}
                  whileTap={{ scale: 0.9 }}
                  className="relative -mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-lg shadow-winalia-violet/40 ring-4 ring-white dark:ring-[#0a0e1a]/90"
                  aria-label="Play Now"
                >
                  <Icon className="h-6 w-6" />
                </motion.button>
              );
            }

            // Link-based items
            if ('href' in item && item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex flex-col items-center gap-0.5 px-3 py-1.5"
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                >
                  <motion.div whileTap={{ scale: 0.85 }}>
                    <Icon
                      className={`h-5 w-5 transition-colors ${
                        active
                          ? 'text-winalia-violet'
                          : 'text-gray-400 group-hover:text-gray-600 dark:text-white/40 dark:group-hover:text-white/70'
                      }`}
                    />
                  </motion.div>
                  <span
                    className={`text-[10px] font-semibold leading-none transition-colors ${
                      active
                        ? 'text-winalia-violet'
                        : 'text-gray-400 group-hover:text-gray-600 dark:text-white/40 dark:group-hover:text-white/70'
                    }`}
                  >
                    {item.label}
                  </span>
                  {active && (
                    <motion.div
                      layoutId="mobile-nav-indicator"
                      className="absolute -bottom-0.5 h-0.5 w-5 rounded-full bg-winalia-violet"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            }

            // Action-based items (Menu, Matches)
            const isMatchesButton = item.id === 'matches';
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleAction(item)}
                whileTap={{ scale: 0.85 }}
                className="group flex flex-col items-center gap-0.5 px-3 py-1.5"
                aria-label={item.label}
              >
                <Icon className={`h-5 w-5 transition-colors ${
                  isMatchesButton
                    ? 'text-red-500 group-hover:text-red-600 dark:text-red-400 dark:group-hover:text-red-300'
                    : 'text-gray-400 group-hover:text-gray-600 dark:text-white/40 dark:group-hover:text-white/70'
                }`} />
                <span className={`text-[10px] font-semibold leading-none transition-colors ${
                  isMatchesButton
                    ? 'text-red-500 group-hover:text-red-600 dark:text-red-400 dark:group-hover:text-red-300'
                    : 'text-gray-400 group-hover:text-gray-600 dark:text-white/40 dark:group-hover:text-white/70'
                }`}>
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default memo(MobileNavBar);
