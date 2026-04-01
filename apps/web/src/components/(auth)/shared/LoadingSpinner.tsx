'use client';

import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  overlay?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export default function LoadingSpinner({ 
  size = 'md', 
  message, 
  overlay = false,
  className = ''
}: LoadingSpinnerProps) {
  const spinner = (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className={`flex flex-col items-center gap-3 ${className}`}
    >
      <div 
        className={`animate-spin rounded-full border-4 border-purple-200 border-t-winalia-violet ${sizeClasses[size]}`}
        role="status"
        aria-label="Loading"
      />
      {message && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm font-medium text-gray-700"
        >
          {message}
        </motion.p>
      )}
    </motion.div>
  );

  if (overlay) {
    return (
      <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-sm">
        <div className="rounded-2xl border border-purple-100 bg-white px-6 py-5 shadow-sm">
          {spinner}
        </div>
      </div>
    );
  }

  return spinner;
}
