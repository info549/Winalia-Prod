'use client';

import { type LucideIcon } from 'lucide-react';

type StatBadgeProps = {
  icon: LucideIcon;
  label: string;
  variant?: 'default' | 'live';
  animate?: boolean;
};

export default function StatBadge({ icon: Icon, label, variant = 'default', animate = false }: StatBadgeProps) {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-white/60',
    live: 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${variantClasses[variant]}`}>
      <Icon className={`h-3 w-3 ${animate ? 'animate-pulse' : ''}`} aria-hidden />
      {label}
    </span>
  );
}
