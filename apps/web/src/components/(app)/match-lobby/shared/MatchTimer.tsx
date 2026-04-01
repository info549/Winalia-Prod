'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export interface MatchTimerProps {
  countdown: number;
  formatTime: (seconds: number) => string;
  label?: string;
  className?: string;
}

function MatchTimer({
  countdown,
  formatTime,
  label = 'Expire in',
  className = ''
}: MatchTimerProps) {
  return (
    <motion.div 
      className={`flex items-center justify-center py-3 ${className}`}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
    >
      <div className="relative flex items-center gap-2.5 rounded-full px-4 py-2.5 backdrop-blur-sm">
        {/* Gradient border */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-winalia-rose to-winalia-violet p-[2px]">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-winalia-rose/40 via-winalia-violet/40 to-winalia-rose/40" />
        </div>
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-winalia-rose/30 to-winalia-violet/30 blur-xl -z-10 animate-pulse" style={{ animationDuration: '2s' }} />
        <Clock className="h-4 w-4 text-gray-900 dark:text-white flex-shrink-0 relative z-10" aria-hidden="true" />
        <span className="text-xs font-semibold text-gray-900 dark:text-white relative z-10">{label}</span>
        <motion.span 
          key={countdown}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 0.3 }}
          className="text-sm font-bold text-gray-900 dark:text-white tabular-nums relative z-10"
        >
          {formatTime(countdown)}
        </motion.span>
      </div>
    </motion.div>
  );
}

export default memo(MatchTimer);
