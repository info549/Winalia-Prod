'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Trophy, XCircle, AlertTriangle, StopCircle, Clock, Award } from 'lucide-react';
import { MatchState, MatchSettings } from '../types';
import { formatTime as formatTimeUtil } from '../utils';

export interface VictoryDefeatSectionProps {
  matchState: MatchState;
  matchSettings: MatchSettings;
  victoryCountdown?: number;
  formatTime?: (seconds: number) => string;
  className?: string;
  variant?: 'cash' | 'ranked';
  rankedMeta?: RankedDefeatMeta;
}

interface RankedDefeatMeta {
  rankTier?: string | null;
  currentElo?: number | null;
  eloLoss?: number;
  eloGain?: number;
}

interface StatusConfig {
  icon: typeof Trophy;
  title: string;
  iconColor: string;
  accentColor: string;
  statusPill?: string;
  statusPillColor: string;
}

const STATUS_CONFIGS: Record<string, StatusConfig> = {
  victory: {
    icon: Trophy,
    title: 'Victory Declared',
    iconColor: 'text-emerald-400',
    accentColor: 'from-emerald-500 to-cyan-400',
    statusPill: 'Victory',
    statusPillColor: 'emerald'
  },
  completed: {
    icon: Trophy,
    title: 'Victory!',
    iconColor: 'text-emerald-400',
    accentColor: 'from-emerald-500 to-cyan-400',
    statusPill: 'Victory',
    statusPillColor: 'emerald'
  },
  completed_defeat: {
    icon: XCircle,
    title: 'Defeat',
    iconColor: 'text-rose-400',
    accentColor: 'from-rose-500 to-orange-500',
    statusPill: 'Defeat',
    statusPillColor: 'rose'
  },
  disputed: {
    icon: AlertTriangle,
    title: 'Disputed',
    iconColor: 'text-amber-400',
    accentColor: 'from-amber-500 to-winalia-violet',
    statusPill: 'Review (24h)',
    statusPillColor: 'amber'
  },
  cancelled: {
    icon: StopCircle,
    title: 'Cancelled',
    iconColor: 'text-gray-600 dark:text-white/60',
    accentColor: 'from-slate-500 to-slate-400',
    statusPill: 'Cancelled',
    statusPillColor: 'slate'
  }
};

function VictoryDefeatSection({
  matchState,
  matchSettings,
  victoryCountdown = 900,
  formatTime = formatTimeUtil,
  className = '',
  variant = 'cash',
  rankedMeta
}: VictoryDefeatSectionProps) {
  const config = STATUS_CONFIGS[matchState];
  const prizeFormatted = useMemo(() => matchSettings.prize.toFixed(2), [matchSettings.prize]);
  
  if (!config) return null;

  const isVictoryPending = matchState === 'victory';
  const isVictory = matchState === 'completed';
  const isDefeat = matchState === 'completed_defeat';
  const isDisputed = matchState === 'disputed';
  const isCancelled = matchState === 'cancelled';
  const IconComponent = config.icon;

  const rankedCurrentElo = typeof rankedMeta?.currentElo === 'number' ? rankedMeta.currentElo : 0;
  const rankedEloLoss = typeof rankedMeta?.eloLoss === 'number' ? rankedMeta.eloLoss : 24;
  const rankedEloGain = typeof rankedMeta?.eloGain === 'number' ? rankedMeta.eloGain : 24;
  const rankedEloAfterLoss = Math.max(0, rankedCurrentElo - rankedEloLoss);
  const rankedEloAfterWin = Math.max(0, rankedCurrentElo + rankedEloGain);
  const rankedTierLabel = rankedMeta?.rankTier || null;
  const rankedProgressBefore = Math.max(0, Math.min(1, (Math.abs(rankedCurrentElo) % 100) / 100));
  const rankedProgressAfter = Math.max(0, Math.min(1, (Math.abs(rankedEloAfterLoss) % 100) / 100));
  const rankedProgressAfterWin = Math.max(0, Math.min(1, (Math.abs(rankedEloAfterWin) % 100) / 100));
  const rankedProgressDrop = Math.max(0, rankedProgressBefore - rankedProgressAfter);
  const rankedProgressGain = Math.max(0, rankedProgressAfterWin - rankedProgressBefore);
  const formatRankedProgress = (value: number) => `${Math.round(value * 100)}%`;

  // Status pill styling based on color
  const statusPillClasses = {
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-[0_0_8px_rgba(16,185,129,0.15)]',
    rose: 'bg-rose-500/20 text-rose-400 border-rose-500/40 shadow-[0_0_8px_rgba(244,63,94,0.15)]',
    amber: 'bg-amber-500/20 text-amber-400 border-amber-500/40 shadow-[0_0_8px_rgba(245,158,11,0.15)]',
    slate: 'bg-slate-500/20 text-gray-600 dark:text-white/60 border-slate-500/40 shadow-[0_0_8px_rgba(100,116,139,0.1)]'
  };

  const shouldStretch = !(variant === 'ranked' && isDefeat);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={`w-full ${shouldStretch ? 'h-full flex items-center' : ''} ${className}`}
    >
      {/* Card with gradient border - matching TeamPanel style */}
      <div className={`relative overflow-hidden rounded-2xl p-[1px] w-full ${shouldStretch ? 'h-full' : ''}`}>
        {/* Gradient border with subtle glow */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${config.accentColor} opacity-40`} />
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${config.accentColor} opacity-0 blur-sm transition-opacity duration-300`} />
        
        {/* Content */}
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a] p-3 sm:p-3.5 flex flex-col ${shouldStretch ? 'h-full' : ''} backdrop-blur-sm`}>
          {/* Lean Header Row: Icon + Title + Status Pill */}
          {(isDefeat || isCancelled || isVictory || isVictoryPending || isDisputed) ? (
            <div className="flex flex-col items-center gap-2 mb-3">
              <div className="relative">
                <IconComponent 
                  className={`h-[26px] w-[26px] ${config.iconColor} drop-shadow-[0_0_8px_currentColor]`} 
                  aria-hidden="true" 
                />
              </div>
              <h3 className={`text-sm font-bold bg-gradient-to-r ${config.accentColor} bg-clip-text text-transparent`} style={{ lineHeight: '1.2' }}>
                {config.title}
              </h3>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 mb-3" style={{ lineHeight: '1.2' }}>
              <div className="relative">
                <IconComponent 
                  className={`h-[20px] w-[20px] flex-shrink-0 ${config.iconColor} drop-shadow-[0_0_6px_currentColor]`} 
                  aria-hidden="true" 
                />
              </div>
              <h3 className={`text-sm font-bold bg-gradient-to-r ${config.accentColor} bg-clip-text text-transparent flex-1`} style={{ lineHeight: '1.2' }}>
                {config.title}
              </h3>
              {config.statusPill && !isCancelled && !isVictory && !isVictoryPending && !isDisputed && (
                <span className={`px-2.5 py-1 text-[10px] font-semibold rounded-md border ${statusPillClasses[config.statusPillColor as keyof typeof statusPillClasses]} flex-shrink-0 shadow-sm`} style={{ lineHeight: '1.2' }}>
                  {config.statusPill}
                </span>
              )}
            </div>
          )}

          {/* Row 1: Prize + XP/Review Stats */}
          {isDefeat ? (
            variant === 'ranked' ? (
              <div className="mb-3 space-y-3 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-2xl border border-rose-200 dark:border-white/10 bg-gradient-to-b from-rose-50 to-pink-50 dark:from-[#2a0e25] dark:to-[#190815] p-3 text-center flex flex-col items-center justify-center gap-1.5">
                    <p className="text-[11px] uppercase tracking-wide text-gray-600 dark:text-white/60">ELO lost</p>
                    <p className="text-xl font-bold text-[#ff7edb]">-{rankedEloLoss}</p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gradient-to-b from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a] p-3 text-center flex flex-col items-center justify-center gap-1">
                    <p className="text-[11px] uppercase tracking-wide text-gray-600 dark:text-white/60">New ELO</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">{rankedEloAfterLoss.toLocaleString()}</p>
                    <p className="text-[11px] text-gray-600 dark:text-white/40">(-{rankedEloLoss})</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-gray-600 dark:text-white/50">
                    <span>Progress to next rank</span>
                    <span className="text-gray-600 dark:text-white/70">
                      {formatRankedProgress(rankedProgressBefore)} → {formatRankedProgress(rankedProgressAfter)}
                    </span>
                  </div>
                  <div className="relative h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#ff7edb] to-[#a855f7]"
                      style={{ width: `${rankedProgressBefore * 100}%` }}
                    />
                    {rankedProgressDrop > 0 && (
                      <div
                        className="absolute inset-y-0 rounded-full bg-gradient-to-r from-transparent via-[#ff4e8a]/30 to-transparent"
                        style={{
                          left: `${rankedProgressAfter * 100}%`,
                          width: `${rankedProgressDrop * 100}%`
                        }}
                      />
                    )}
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#ff7edb] to-[#a855f7] opacity-60"
                      style={{ width: `${rankedProgressAfter * 100}%` }}
                    />
                  </div>
                  {rankedProgressDrop > 0 && (
                    <div className="text-right text-[11px] font-semibold text-[#ff7edb]">
                      -{Math.round(rankedProgressDrop * 100)}%
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex justify-center mb-3">
                <div className="relative flex flex-col items-center bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent rounded-lg px-3 py-2.5 border border-emerald-500/20 backdrop-blur-sm shadow-[0_2px_8px_rgba(16,185,129,0.15)] w-full sm:max-w-[calc(50%-0.625rem)]">
                  <div className="flex items-center justify-center gap-1 mb-1.5">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider" style={{ lineHeight: '1.2' }}>Bonus</span>
                    <span className="text-xs font-medium text-gray-600 dark:text-white/50" style={{ lineHeight: '1.2' }}>XP</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    <Award className="h-4 w-4 text-emerald-400/90 flex-shrink-0" aria-hidden="true" />
                    <span className="text-base font-semibold text-gray-900 dark:text-white" style={{ lineHeight: '1.2' }}>
                      +5
                    </span>
                  </div>
                </div>
              </div>
            )
          ) : isDisputed ? (
            /* Disputed: Only Review Status, Centered */
            <div className="flex justify-center mb-3">
              <div className="relative flex flex-col items-center bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent rounded-lg px-3 py-2.5 border border-amber-500/20 backdrop-blur-sm shadow-[0_2px_8px_rgba(245,158,11,0.15)] w-full sm:max-w-[calc(50%-0.625rem)]">
                <span className="text-xs font-medium text-gray-600 dark:text-white/50 mb-1.5" style={{ lineHeight: '1.2' }}>Status</span>
                <span className="text-base font-semibold text-amber-400" style={{ lineHeight: '1.2' }}>
                  Review
                </span>
              </div>
            </div>
          ) : !isCancelled ? (
            variant === 'ranked' && isVictory ? (
              <div className="mb-3 space-y-3 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-2xl border border-emerald-200 dark:border-white/10 bg-gradient-to-b from-emerald-50 to-white dark:from-[#163123] dark:to-[#0c1b13] p-3 text-center flex flex-col items-center justify-center gap-1.5">
                    <p className="text-[11px] uppercase tracking-wide text-emerald-600 dark:text-emerald-200/80">ELO gained</p>
                    <p className="text-xl font-bold text-emerald-600 dark:text-emerald-300">+{rankedEloGain}</p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gradient-to-b from-gray-50 to-white dark:from-[#15202b] dark:to-[#0d0f1b] p-3 text-center flex flex-col items-center justify-center gap-1">
                    <p className="text-[11px] uppercase tracking-wide text-gray-600 dark:text-white/60">New ELO</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">{rankedEloAfterWin.toLocaleString()}</p>
                    <p className="text-[11px] text-gray-600 dark:text-white/40">(+{rankedEloGain})</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-gray-600 dark:text-white/50">
                    <span>Progress to next rank</span>
                    <span className="text-gray-600 dark:text-white/70">
                      {formatRankedProgress(rankedProgressBefore)} → {formatRankedProgress(rankedProgressAfterWin)}
                    </span>
                  </div>
                  <div className="relative h-2 rounded-full bg-emerald-100 dark:bg-emerald-300/10 overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-300 to-cyan-400"
                      style={{ width: `${rankedProgressBefore * 100}%` }}
                    />
                    {rankedProgressGain > 0 && (
                      <div
                        className="absolute inset-y-0 rounded-full bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent"
                        style={{
                          left: `${rankedProgressBefore * 100}%`,
                          width: `${rankedProgressGain * 100}%`
                        }}
                      />
                    )}
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-300 to-cyan-400 opacity-60"
                      style={{ width: `${rankedProgressAfterWin * 100}%` }}
                    />
                  </div>
                  {rankedProgressGain > 0 && (
                    <div className="text-right text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                      +{Math.round(rankedProgressGain * 100)}%
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3`}>
                {/* Prize Tile */}
                {isVictory && (
                  <div className="relative flex flex-col items-center bg-gradient-to-br from-white/5 via-white/3 to-transparent rounded-lg px-3 py-2.5 border border-gray-300 dark:border-white/10 backdrop-blur-sm shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
                    <span className="text-xs font-medium text-gray-600 dark:text-white/50 mb-1.5" style={{ lineHeight: '1.2' }}>Prize</span>
                    <div className="flex items-center justify-center gap-1.5">
                      <span className="text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500" style={{ lineHeight: '1.2' }}>
                        {prizeFormatted}
                      </span>
                      <Image 
                        src="/Icons & Currencies/PNG/W-Coins-icon.png" 
                        alt="Coins" 
                        width={18} 
                        height={18} 
                        style={{ width: 18, height: 18, minWidth: 18, minHeight: 18 }}
                        className="flex-shrink-0 drop-shadow-[0_0_2px_rgba(251,191,36,0.4)]"
                        unoptimized 
                      />
                    </div>
                  </div>
                )}

                {/* XP Bonus */}
                {isVictory && (
                  <div className="relative flex flex-col items-center bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent rounded-lg px-3 py-2.5 border border-emerald-500/20 backdrop-blur-sm shadow-[0_2px_8px_rgba(16,185,129,0.15)]">
                    <div className="flex items-center justify-center gap-1 mb-1.5" style={{ lineHeight: '1.2' }}>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Bonus</span>
                      <span className="text-xs font-medium text-gray-600 dark:text-white/50" style={{ lineHeight: '1.2' }}>XP</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5">
                      <Award className="h-4 w-4 text-emerald-400/90 flex-shrink-0" aria-hidden="true" />
                      <span className="text-base font-semibold text-gray-900 dark:text-white" style={{ lineHeight: '1.2' }}>
                        +24
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )
          ) : null}

          {/* Disputed: Additional Info */}
          {isDisputed && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 dark:text-white/60 leading-snug text-center" style={{ lineHeight: '1.3' }}>
                Submit evidence or contact support.
              </p>
            </div>
          )}

          {/* Cancelled: Refund Info */}
          {isCancelled && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 dark:text-white/60 leading-snug text-center" style={{ lineHeight: '1.3' }}>
                {variant === 'ranked'
                  ? 'This ranked match has been cancelled. No ELO has been gained or lost.'
                  : 'Entry refunded. No rating change.'}
              </p>
            </div>
          )}

          {/* Row 2: Rank Progress Bar (Victory/Defeat only, cash variant) */}
          {(isVictory || isDefeat) && variant !== 'ranked' && (
            <div className="flex-1 flex flex-col justify-end">
              {/* Progress Bar Container with Level Indicators at Ends */}
              <div className="relative mb-3">
                <div className="flex items-center gap-2">
                  {/* Left: Level 12 */}
                  <div className="flex items-baseline gap-1.5 flex-shrink-0">
                    <span className="text-[10px] font-medium text-gray-600 dark:text-white/40 uppercase tracking-wider" style={{ lineHeight: '1.2' }}>Level</span>
                    <span className="text-base font-bold text-gray-900 dark:text-white" style={{ lineHeight: '1.2' }}>12</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="relative flex-1 bg-gray-100 dark:bg-white/10 rounded-full h-3 overflow-hidden shadow-inner border border-gray-300 dark:border-white/5">
                    <motion.div
                      className="bg-gradient-to-r from-winalia-rose via-winalia-violet to-winalia-rose h-3 rounded-full shadow-[0_0_12px_rgba(201,31,181,0.5)]"
                      style={{ backgroundSize: '200% 100%' }}
                      initial={{ width: 0 }}
                      animate={{ width: isVictory ? '62%' : '20%' }}
                      transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                    />
                    {/* Shimmer effect overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full"
                      initial={{ x: '-100%' }}
                      animate={{ x: '200%' }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        repeatDelay: 1,
                        ease: 'easeInOut'
                      }}
                    />
                  </div>
                  
                  {/* Right: Level 13 */}
                  <div className="flex items-baseline gap-1.5 flex-shrink-0">
                    <span className="text-base font-bold text-gray-600 dark:text-white/60" style={{ lineHeight: '1.2' }}>13</span>
                    <span className="text-[10px] font-medium text-gray-600 dark:text-white/40 uppercase tracking-wider" style={{ lineHeight: '1.2' }}>Next</span>
                  </div>
                </div>
              </div>
              
              {/* Caption for Defeat only */}
              {isDefeat && (
                <p className="text-[10px] text-gray-600 dark:text-white/50 leading-tight text-center" style={{ lineHeight: '1.3' }}>
                  Keep practicing
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default memo(VictoryDefeatSection);
