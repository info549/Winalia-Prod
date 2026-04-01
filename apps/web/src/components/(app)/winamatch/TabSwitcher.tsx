'use client';

import { motion } from 'framer-motion';
import { Globe, Trophy, Clock, LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type Tab = {
  id: string;
  label: string;
  icon: LucideIcon | 'heart';
};

const TABS: Tab[] = [
  { id: 'public', label: 'Public', icon: Globe },
  { id: 'favorites', label: 'Favorites', icon: 'heart' },
  { id: 'myMatches', label: 'My Matches', icon: Trophy },
  { id: 'ongoing', label: 'Ongoing Matches', icon: Clock },
];

type TabSwitcherProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export default function TabSwitcher({ activeTab, onTabChange }: TabSwitcherProps) {
  const variants = useAccessibleVariants();

  return (
    <div className="max-w-full overflow-x-auto rounded-2xl border border-gray-300 bg-gray-100 p-1 sm:p-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-[#0a0f1d]/80 scrollbar-none snap-x snap-mandatory scroll-smooth md:snap-none" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="flex gap-1 sm:gap-1.5">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className={`flex snap-center items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl px-2.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-white text-gray-900 shadow-md dark:bg-white dark:text-gray-900'
                  : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900 dark:text-white dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              {tab.icon === 'heart' ? (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : (
                <tab.icon className="h-4 w-4" />
              )}
              {tab.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
