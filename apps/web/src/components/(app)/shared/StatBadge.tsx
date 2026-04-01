'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

type StatBadgeProps = {
  icon?: LucideIcon;
  label: string;
  variant?: 'default' | 'live' | 'success' | 'warning';
  animate?: boolean;
};

const variantClasses = {
  default: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-white/80',
  live: 'bg-rose-500/20 text-rose-500',
  success: 'bg-emerald-500/20 text-emerald-500',
  warning: 'bg-amber-500/20 text-amber-500',
};

export default function StatBadge({
  icon: Icon,
  label,
  variant = 'default',
  animate = false,
}: StatBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${variantClasses[variant]}`}>
      {Icon && (
        <span className="relative">
          <Icon className="h-4 w-4" />
          {animate && variant === 'live' && (
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-rose-500"
            />
          )}
        </span>
      )}
      <span>{label}</span>
    </div>
  );
}
