'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MatchState } from '../types';
import { formatTime as formatTimeUtil } from '../utils';

export interface ProgressIndicatorsProps {
  matchState: MatchState;
  victoryCountdown: number;
  opponentVictoryCountdown: number;
  formatTime?: (seconds: number) => string; // Optional, falls back to util
  className?: string;
}

function ProgressIndicators({
  matchState,
  victoryCountdown,
  opponentVictoryCountdown,
  formatTime = formatTimeUtil,
  className = ''
}: ProgressIndicatorsProps) {
  const progressWidth = useMemo(() => {
    if (matchState === 'victory') return (victoryCountdown / 900) * 100;
    if (matchState === 'opponent_victory') return (opponentVictoryCountdown / 900) * 100;
    return 100;
  }, [matchState, victoryCountdown, opponentVictoryCountdown]);
  
  const displayTime = useMemo(() => {
    return matchState === 'victory' ? formatTime(victoryCountdown) : formatTime(opponentVictoryCountdown);
  }, [matchState, victoryCountdown, opponentVictoryCountdown, formatTime]);
  if (matchState !== 'victory' && matchState !== 'opponent_victory') {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`w-full ${className}`}
    >
      <div className="relative overflow-hidden rounded-xl p-[1px] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-[#1a1424] dark:to-[#0d0b1a]">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-winalia-rose to-winalia-violet opacity-40" />
        <div className="relative rounded-xl bg-gradient-to-br from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a] p-2.5 sm:p-3 shadow-lg shadow-winalia-rose/10">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-winalia-rose/10 to-winalia-violet/10 blur-xl" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-white/70">
              {matchState === 'victory' ? 'Waiting for opponent confirmation' : 'Confirm match result'}
            </span>
            <span className="text-xs sm:text-sm font-bold bg-gradient-to-r from-winalia-rose to-winalia-violet bg-clip-text text-transparent tabular-nums">
              {displayTime}
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-white/10 rounded-full h-2 overflow-hidden shadow-inner">
            <motion.div 
              className="bg-gradient-to-r from-winalia-rose via-winalia-violet to-winalia-rose h-2 rounded-full shadow-[0_0_15px_rgba(201,31,181,0.6)]"
              initial={{ width: '100%' }}
              animate={{ width: `${progressWidth}%` }}
              transition={{ duration: 1, ease: 'linear' }}
            />
          </div>
        </div>
        </div>
      </div>
    </motion.div>
  );
}

// Memoize to prevent unnecessary re-renders when parent state changes
export default memo(ProgressIndicators);
