'use client';

import { motion } from 'framer-motion';
import { LucideIcon, Inbox } from 'lucide-react';

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export default function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-16 text-center dark:border-white/10 dark:bg-white/[0.02]">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/5">
        <Icon className="h-8 w-8 text-slate-400 dark:text-white/40" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-white/60">{description}</p>
      )}
      {action && (
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={action.onClick}
          className="mt-4 rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
        >
          {action.label}
        </motion.button>
      )}
    </div>
  );
}
