'use client';

import { motion } from 'framer-motion';
import { Target, Swords, Box, Zap, Grid3X3, Shield, Timer, LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type GameMode = {
  name: string;
  matchType: string;
  count: number;
  icon: LucideIcon;
  isLive?: boolean;
};

const GAME_MODES: GameMode[] = [
  { name: 'Live', matchType: 'All Styles', count: 12, icon: Target, isLive: true },
  { name: 'Realistic', matchType: 'Realistic', count: 6, icon: Swords },
  { name: 'Box Fight', matchType: 'Boxfight', count: 6, icon: Box },
  { name: 'Zone Wars', matchType: 'Zone Wars', count: 5, icon: Zap },
  { name: 'Piece Control', matchType: 'Piece Control', count: 4, icon: Grid3X3 },
  { name: 'Build Fight', matchType: 'Build Fight', count: 6, icon: Shield },
  { name: 'Kill Race', matchType: 'Kill Race', count: 4, icon: Timer },
  { name: 'Zero Build Realistic', matchType: 'ZB Realistic', count: 4, icon: Swords },
  { name: 'Zero Build Box Fight', matchType: 'ZB Boxfight', count: 4, icon: Box },
];

type GameModeFilterProps = {
  activeMode: string;
  onModeChange: (mode: string) => void;
};

export default function GameModeFilter({ activeMode, onModeChange }: GameModeFilterProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(15)}
      className="p-0"
    >
      <div className="relative">
        {/* Gradient fade edges — mobile only */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 rounded-l-2xl bg-gradient-to-r from-gray-100 to-transparent dark:from-[#0a0f1d] md:hidden" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 rounded-r-2xl bg-gradient-to-l from-gray-100 to-transparent dark:from-[#0a0f1d] md:hidden" />

        <div className="w-full overflow-x-auto rounded-2xl border border-gray-300 bg-gray-100 p-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-[#0a0f1d]/80 scrollbar-none snap-x snap-mandatory scroll-smooth md:snap-none" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="flex w-max gap-1 sm:w-full">
            {GAME_MODES.map((mode) => {
              const isActive = activeMode === mode.matchType;
              const Icon = mode.icon;
              return (
                <motion.button
                  key={mode.name}
                  onClick={() => onModeChange(mode.matchType)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex min-w-0 flex-1 snap-center flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-center text-[10px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose shadow-md'
                      : 'hover:bg-winalia-violet/10 dark:hover:bg-white/5'
                  }`}
                >
                  <div
                    className={`relative flex h-8 w-8 items-center justify-center rounded-xl ${
                      isActive ? 'bg-white/10' : 'bg-gray-200 dark:bg-white/5'
                    }`}
                  >
                    {mode.isLive ? (
                      <span className="relative flex h-3 w-3 items-center justify-center">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-300" />
                      </span>
                    ) : (
                      Icon && (
                        <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-winalia-rose'}`} />
                      )
                    )}
                    {!mode.isLive && (
                      <span
                        className={`absolute -right-0.5 -top-0.5 inline-flex min-w-[20px] translate-x-1/4 -translate-y-1/4 rounded-full px-1.5 text-[9px] font-extrabold ${
                          isActive
                            ? 'bg-white/90 text-gray-900 shadow'
                            : 'bg-winalia-violet/20 text-gray-900 dark:bg-winalia-violet/30 dark:text-white'
                        }`}
                      >
                        {mode.count}
                      </span>
                    )}
                  </div>
                  <span className={`truncate px-1 ${isActive ? 'text-white' : 'text-gray-600 dark:text-white'}`}>
                    {mode.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
