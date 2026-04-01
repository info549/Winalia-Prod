'use client';

import { motion } from 'framer-motion';

type FilterTabsProps<T extends string> = {
  tabs: readonly T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  variant?: 'pills' | 'underline';
  size?: 'sm' | 'md';
  className?: string;
};

export default function FilterTabs<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  variant = 'pills',
  size = 'md',
  className = '',
}: FilterTabsProps<T>) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
  };

  if (variant === 'underline') {
    return (
      <div className={`flex gap-4 sm:gap-6 overflow-x-auto border-b border-slate-200 dark:border-white/10 scrollbar-none ${className}`}>
        {tabs.map((tab) => (
          <motion.button
            key={tab}
            onClick={() => onTabChange(tab)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`relative border-b-2 px-1 pb-4 text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'border-winalia-violet text-winalia-violet'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-white/60 dark:hover:text-white/90'
            }`}
          >
            {tab}
          </motion.button>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tabs.map((tab) => (
        <motion.button
          key={tab}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onTabChange(tab)}
          className={`rounded-lg font-medium transition-colors ${sizeClasses[size]} ${
            activeTab === tab
              ? 'bg-winalia-violet text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10'
          }`}
        >
          {tab}
        </motion.button>
      ))}
    </div>
  );
}
