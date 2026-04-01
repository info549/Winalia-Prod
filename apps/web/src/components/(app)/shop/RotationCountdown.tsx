'use client';

import { useState, useEffect, useCallback } from 'react';
import { Clock, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type RotationCountdownProps = {
  rotationEndsAt: string;
  onExpire: () => void;
  showHeader?: boolean;
  showProgress?: boolean;
  align?: 'left' | 'right';
  size?: 'default' | 'compact';
};

export default function RotationCountdown({
  rotationEndsAt,
  onExpire,
  showHeader = true,
  showProgress = true,
  align = 'left',
  size = 'default',
}: RotationCountdownProps) {
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isResetting, setIsResetting] = useState(false);

  const calculateTimeRemaining = useCallback(() => {
    const expiresAt = new Date(rotationEndsAt).getTime();
    const now = Date.now();
    return Math.max(0, expiresAt - now);
  }, [rotationEndsAt]);

  useEffect(() => {
    setTimeRemaining(calculateTimeRemaining());

    const interval = setInterval(() => {
      const remaining = calculateTimeRemaining();
      setTimeRemaining(remaining);

      if (remaining <= 0 && !isResetting) {
        setIsResetting(true);
        setTimeout(() => {
          onExpire();
          setIsResetting(false);
        }, 2000);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [rotationEndsAt, calculateTimeRemaining, onExpire, isResetting]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  };

  const time = formatTime(timeRemaining);
  const totalDuration = 24 * 60 * 60 * 1000;
  const progress = Math.max(0, Math.min(100, (timeRemaining / totalDuration) * 100));

  return (
    <AnimatePresence mode="wait">
      {isResetting ? (
        <motion.div
          key="resetting"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="flex flex-col items-center justify-center gap-3 py-4"
        >
          <RefreshCw className="h-8 w-8 animate-spin text-winalia-violet" />
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            Resetting shop rotation...
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="countdown"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
            {showHeader && (
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">
                    Next Rotation
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-white/60 sm:text-sm">
                    New items drop daily at 00:00 UTC
                  </p>
                </div>
              </div>
            )}

            {/* Countdown Display */}
            <div
              className={`flex items-center ${align === 'right' ? 'justify-end' : 'justify-start'} ${
                size === 'compact' ? 'gap-2 sm:gap-3' : 'gap-3 sm:gap-4'
              }`}
              role="timer"
              aria-live="polite"
              aria-atomic="true"
              aria-label={`Time remaining: ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds`}
            >
              {(() => {
                const digitClass =
                  size === 'compact'
                    ? 'h-12 w-12 sm:h-12 sm:w-12 text-xl sm:text-2xl'
                    : 'h-14 w-14 sm:h-16 sm:w-16 text-2xl sm:text-3xl';
                const labelClass =
                  size === 'compact'
                    ? 'text-[9px] font-semibold uppercase tracking-wide text-gray-600 dark:text-white/60 sm:text-[10px]'
                    : 'text-[10px] font-semibold uppercase tracking-wider text-gray-600 dark:text-white/60 sm:text-xs';
                const colonClass = size === 'compact' ? 'mb-4 text-2xl' : 'mb-5 text-3xl';

                const renderDigit = (value: string, label: string) => (
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`flex items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 font-mono font-bold text-gray-900 transition-all dark:border-white/10 dark:bg-white/5 dark:text-white ${digitClass}`}
                    >
                      {value}
                    </div>
                    <span className={labelClass}>{label}</span>
                  </div>
                );

                return (
                  <>
                    {renderDigit(time.hours, 'Hours')}

                    <span className={`${colonClass} font-bold text-gray-300 dark:text-white/30`}>:</span>

                    {renderDigit(time.minutes, 'Minutes')}

                    <span className={`${colonClass} font-bold text-gray-300 dark:text-white/30`}>:</span>

                    {renderDigit(time.seconds, 'Seconds')}
                  </>
                );
              })()}
            </div>

            {showProgress && (
              <div className="relative h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-rose"
                  initial={{ width: `${progress}%` }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
