'use client';

import type React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const SETTINGS_TABS = [
  { key: 'account', label: 'Account', href: '/settings/account' },
  { key: 'premium', label: 'Subscriptions', href: '/settings/premium' },
  { key: 'security', label: 'Security', href: '/settings/security' },
  { key: 'verification', label: 'Verification', href: '/settings/verification' },
] as const;

export type SettingsSidebarProps = {
  className?: string;
};

export default function SettingsSidebar({ className, activeTab }: SettingsSidebarProps & { activeTab?: (typeof SETTINGS_TABS)[number]['key'] }) {
  const pathname = usePathname();
  const variants = useAccessibleVariants();

  const pathActiveKey =
    SETTINGS_TABS.find((tab) => pathname === tab.href || pathname?.startsWith(`${tab.href}/`))?.key;
  const currentActiveKey = activeTab ?? pathActiveKey;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { key } = event;
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End', 'Enter', ' '].includes(key)) return;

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

    if (key === 'Home') {
      tabs[0]?.focus();
      return;
    }

    if (key === 'End') {
      tabs[tabs.length - 1]?.focus();
      return;
    }

    const delta = key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (currentIndex + delta + tabs.length) % tabs.length;
    tabs[nextIndex]?.focus();
  };

  return (
    <aside
      className={
        className ??
        'w-full max-w-xs rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-3 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]'
      }
      aria-label="Settings navigation"
    >
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-2"
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={handleKeyDown}
      >
        {SETTINGS_TABS.map((tab, index) => {
          const isActive = currentActiveKey ? currentActiveKey === tab.key : false;
          const tabId = `settings-tab-${tab.key}`;
          const panelId = `settings-panel-${tab.key}`;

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
                      : 'border-gray-200 bg-white text-gray-700 hover:border-winalia-violet/40 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-winalia-violet/40 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="text-sm font-semibold tracking-tight">{tab.label}</span>
                  {!isActive && (
                    <span className="mt-0.5 text-xs text-gray-500 dark:text-white/50">Tap to open</span>
                  )}
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </aside>
  );
}
