'use client';

import React from 'react';
import { motion } from 'framer-motion';

type ProfileCardProps = {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
  noPadding?: boolean;
};

export default function ProfileCard({ 
  children, 
  className = '', 
  centered = false,
  noPadding = false,
}: ProfileCardProps) {
  return (
    <motion.section
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] ${
        !noPadding ? 'p-4 sm:p-5' : ''
      } ${centered ? 'text-center' : ''} ${className}`}
    >
      {children}
    </motion.section>
  );
}
