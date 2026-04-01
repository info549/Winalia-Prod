'use client';

import { memo } from 'react';
import Image from 'next/image';
import { MatchSettings } from '../types';

export interface MatchInfoCardProps {
  matchSettings: MatchSettings;
  className?: string;
  variant?: 'cash' | 'ranked';
  yourElo?: number;
  opponentElo?: number;
}

function MatchInfoCard({ matchSettings, className = '', variant = 'cash', yourElo, opponentElo }: MatchInfoCardProps) {
  const isRanked = variant === 'ranked';
  const formatNumber = (value?: number) =>
    typeof value === 'number' ? value.toLocaleString() : '—';

  return (
    <div className={`relative ${className}`}>
      {/* Soft glow behind the card - layered for depth */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-winalia-rose/20 via-winalia-violet/15 to-winalia-rose/20 blur-xl" style={{ zIndex: 0 }} />
      <div className="absolute -inset-2 rounded-xl bg-gradient-to-r from-winalia-rose/10 to-winalia-violet/10 blur-2xl" style={{ zIndex: 0 }} />
      
      {/* Card container */}
      <div className="relative overflow-hidden rounded-xl border border-gray-300 dark:border-white/5 bg-gradient-to-b from-gray-50 to-white dark:from-[#0d1629] dark:to-[#0a0f1d] shadow-lg" style={{ zIndex: 1 }}>
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-300 dark:border-white/5 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white">{matchSettings.gameMode}</h3>
          {isRanked && (
            <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-600 dark:text-white/60">Ranked</span>
          )}
        </div>

      {/* Match Details */}
      <div className="px-4 py-3 space-y-3">
        {/* Region, First To, Platform */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <span className="text-[10px] font-medium text-gray-600 dark:text-white/50 block mb-1">Region</span>
            <span className="text-xs font-bold text-gray-900 dark:text-white">{matchSettings.region}</span>
          </div>
          <div>
            <span className="text-[10px] font-medium text-gray-600 dark:text-white/50 block mb-1">First To</span>
            <span className="text-xs font-bold text-gray-900 dark:text-white">{isRanked ? 3 : matchSettings.firstTo}</span>
          </div>
          <div>
            <span className="text-[10px] font-medium text-gray-600 dark:text-white/50 block mb-1">Platform</span>
            <span className="text-xs font-bold text-gray-900 dark:text-white">{isRanked ? 'All' : matchSettings.platform}</span>
          </div>
        </div>

        {/* Entry Fee & Prize / Elo */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <span className="text-[10px] font-medium text-gray-600 dark:text-white/50 block mb-1">
              {isRanked ? 'Your Elo' : 'Entry'}
            </span>
            {isRanked ? (
              <span className="text-sm font-bold text-[#ff7edb]">{formatNumber(yourElo)}</span>
            ) : (
              <div className="flex items-center justify-center gap-1">
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {matchSettings.entry.toFixed(2)}
                </span>
                <Image src="/Icons & Currencies/PNG/W-Coins-icon.png" alt="W-Coins" width={18} height={18} style={{ width: 18, height: 18, minWidth: 18, minHeight: 18 }} className="flex-shrink-0" unoptimized />
              </div>
            )}
          </div>
          <div>
            <span className="text-[10px] font-medium text-gray-600 dark:text-white/50 block mb-1">
              {isRanked ? 'Opponent Elo' : 'Prize'}
            </span>
            {isRanked ? (
              <span className="text-sm font-bold text-[#c084fc]">{formatNumber(opponentElo)}</span>
            ) : (
              <div className="flex items-center justify-center gap-1">
                <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
                  {matchSettings.prize.toFixed(2)}
                </span>
                <Image src="/Icons & Currencies/PNG/W-Coins-icon.png" alt="W-Coins" width={18} height={18} style={{ width: 18, height: 18, minWidth: 18, minHeight: 18 }} className="flex-shrink-0" unoptimized />
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default memo(MatchInfoCard);
