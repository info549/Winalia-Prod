'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type PageHeaderProps = {
  title: string;
  description?: string;
  badge?: {
    icon?: LucideIcon;
    label: string;
    className?: string;
  };
  actions?: React.ReactNode;
  delay?: number;
};

export default function PageHeader({
  title,
  description,
  badge,
  actions,
  delay = 0,
}: PageHeaderProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(15)}
      className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
    >
      <div>
        {badge && (
          <div className={`mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 ${badge.className || 'bg-gradient-to-r from-winalia-violet/20 to-winalia-rose/20'}`}>
            {badge.icon && <badge.icon className="h-4 w-4 text-winalia-violet" />}
            <span className="text-sm font-medium text-gray-900 dark:text-white">{badge.label}</span>
          </div>
        )}
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-gray-600 dark:text-white/60">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </motion.div>
  );
}
