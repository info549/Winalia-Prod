'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Headphones } from 'lucide-react';
import { getMapRulesByGameMode } from '../data/rules';

export interface RulesSupportCardProps {
  gameMode?: string;
  onRulesClick?: () => void;
  onDiscordClick?: () => void;
  className?: string;
}

function RulesSupportCard({ 
  gameMode = 'Realistic',
  onRulesClick, 
  onDiscordClick,
  className = '' 
}: RulesSupportCardProps) {
  // Get the rule name based on game mode
  const mapRule = getMapRulesByGameMode(gameMode);

  return (
    <div className={`overflow-hidden rounded-xl border border-gray-300 dark:border-white/5 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] shadow-lg ${className}`}>
      {/* Header */}
      <div className="px-4 py-2.5 border-b border-gray-300 dark:border-white/5 text-center">
        <h3 className="text-xs font-bold text-gray-900 dark:text-white">Rules & Support</h3>
      </div>

      {/* Buttons Container */}
      <div className="px-3 py-3">
        <div className="flex gap-2">
          {/* Rules Button */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRulesClick}
            className="group relative flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-gray-300 dark:border-white/10 hover:border-winalia-violet/40 transition-all duration-200 overflow-hidden"
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-winalia-violet/0 via-winalia-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            
            {/* Icon */}
            <div className="relative flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-winalia-violet/15 to-transparent">
              <BookOpen className="h-3 w-3 text-winalia-violet" />
            </div>

            {/* Text */}
            <span className="relative text-xs font-semibold text-gray-900 dark:text-white">
              Rules
            </span>
          </motion.button>

          {/* Support Team Button */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDiscordClick}
            className="group relative flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-gray-300 dark:border-white/10 hover:border-winalia-rose/40 transition-all duration-200 overflow-hidden"
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-winalia-rose/0 via-winalia-rose/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            
            {/* Icon */}
            <div className="relative flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-winalia-rose/15 to-transparent">
              <Headphones className="h-3 w-3 text-winalia-rose" />
            </div>

            {/* Text */}
            <span className="relative text-xs font-semibold text-gray-900 dark:text-white">
              Support
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default memo(RulesSupportCard);
