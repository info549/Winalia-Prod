'use client';

import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type SectionCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
};

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export default function SectionCard({
  children,
  className = '',
  delay = 0,
  hover = true,
  padding = 'md',
}: SectionCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.cardEntrance}
      initial="hidden"
      animate="visible"
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`rounded-2xl border border-slate-200 bg-white shadow-[0_20px_45px_rgba(15,23,42,0.08)] dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18] dark:shadow-xl ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
