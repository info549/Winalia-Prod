'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { MatchState } from '../types';

export interface ProgressStep {
  id: string;
  label: string;
  number: number;
}

export interface ProgressStepperProps {
  steps: ProgressStep[];
  currentStepIndex: number;
  matchState: MatchState;
  getStepStatus: (stepIndex: number) => 'completed' | 'active' | 'upcoming';
  className?: string;
}

function ProgressStepper({
  steps,
  currentStepIndex,
  matchState,
  getStepStatus,
  className = ''
}: ProgressStepperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`mx-auto max-w-4xl px-4 py-2 sm:py-3 ${className}`}
      role="progressbar"
      aria-label="Match progress"
      aria-valuenow={currentStepIndex + 1}
      aria-valuemin={1}
      aria-valuemax={steps.length}
    >
      <div className="relative flex items-center justify-between">
        {/* Progress Line Background - positioned to connect circles */}
        <div className="absolute top-4 h-0.5 bg-gray-100 dark:bg-white/10" style={{ left: '16px', right: '16px' }}>
          {/* Animated Progress Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            className="h-full bg-gradient-to-r from-winalia-rose to-winalia-violet"
          />
        </div>

        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isCompleted = status === 'completed';
          const isActive = status === 'active';
          
          return (
            <motion.div
              key={step.id}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                duration: 0.4,
                delay: index * 0.1 + 0.3,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="relative z-10 flex flex-col items-center"
            >
              {isCompleted || isActive ? (
                // Active/Completed state with gradient
                <motion.div
                  animate={{
                    scale: isActive ? [1, 1.05, 1] : 1,
                  }}
                  transition={{
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="relative flex h-8 w-8 items-center justify-center"
                >
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-winalia-rose to-winalia-violet opacity-40 blur-sm" />
                  {/* Main circle with gradient */}
                  <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-r from-winalia-rose to-winalia-violet text-gray-900 dark:text-white shadow-[0_0_20px_rgba(201,31,181,0.4)]">
                    {isCompleted ? (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                      >
                        <Check className="h-4 w-4" />
                      </motion.div>
                    ) : (
                      <span className="text-xs font-bold">{step.number}</span>
                    )}
                  </div>
                </motion.div>
              ) : (
                // Upcoming state with border
                <motion.div
                  className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 dark:bg-[#1a1a24] text-gray-400 dark:text-gray-600 dark:text-white/40 ring-2 ring-gray-300 dark:ring-[#2a2a35] ring-inset transition-all"
                >
                  <span className="text-xs font-bold">{step.number}</span>
                </motion.div>
              )}
              <motion.p 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className={`mt-1.5 text-[10px] sm:text-xs font-medium transition-colors ${
                  status === 'upcoming' ? 'text-gray-400 dark:text-gray-600 dark:text-white/40' : 'text-gray-900 dark:text-white'
                }`}
              >
                {step.id === 'result' && matchState === 'disputed' ? 'Disputed' : step.label}
              </motion.p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default memo(ProgressStepper);
