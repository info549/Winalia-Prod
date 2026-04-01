'use client';

import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(0)}
      className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white py-16 text-center shadow-sm dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
    >
      <Icon className="mb-4 h-12 w-12 text-gray-400 dark:text-white/30" aria-hidden />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-gray-600 dark:text-white/60">{description}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-4 rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-2 text-sm font-semibold text-white transition hover:brightness-110"
        >
          {action.label}
        </button>
      )}
    </motion.div>
  );
}
