'use client';

import { memo, useMemo, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Check, Copy, Shield, X, XCircle } from 'lucide-react';
import { MatchState, Player, TeamSize } from '../types';
import { getGridClasses, getAvatarSizeClasses, getTextSizeClasses, getCardMaxWidth, getRankTierGradient } from '../utils';
import { usePlayerProfile } from '@/components/(app)/player-profile/PlayerProfileProvider';
import { buildProfileDataFromMatchPlayer } from '@/components/(app)/player-profile/utils';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const FALLBACK_AVATAR = '/Avatars/Legendary/Drake.png';

function PlayerAvatarImage({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className?: string }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_AVATAR);
  const handleError = useCallback(() => setImgSrc(FALLBACK_AVATAR), []);
  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={handleError}
      unoptimized
    />
  );
}

const DIVISION_BADGE_MAP: Record<string, string> = {
  Master: '/Ranks/PremiumBadges/png/master.png',
  Diamond: '/Ranks/PremiumBadges/png/diamond.png',
  Platinum: '/Ranks/PremiumBadges/png/platinum.png',
  Gold: '/Ranks/PremiumBadges/png/gold.png',
  Silver: '/Ranks/PremiumBadges/png/silver.png',
  Bronze: '/Ranks/PremiumBadges/png/bronze.png',
  Elite: '/Ranks/PremiumBadges/png/master.png',
};

const getDivisionBadgeSrc = (division?: string) => {
  if (!division) return undefined;
  const base = division.split(' ')[0];
  return DIVISION_BADGE_MAP[division] ?? DIVISION_BADGE_MAP[base];
};

export interface TeamPanelProps {
  players: Player[];
  teamSize: TeamSize;
  teamName: string | null;
  matchState: MatchState;
  isTeam1: boolean;
  currentPlayerReady?: boolean;
  copiedId: string | null;
  onCopyEpicId: (epicId: string) => void;
  cancelVotes?: string[];
  className?: string;
  showRankMeta?: boolean;
  variant?: 'cash' | 'ranked';
  hiddenContent?: boolean;
}

function TeamPanel({
  players,
  teamSize,
  teamName,
  matchState,
  isTeam1,
  currentPlayerReady = false,
  copiedId,
  onCopyEpicId,
  cancelVotes = [],
  className = '',
  showRankMeta = false,
  variant = 'cash',
  hiddenContent = false
}: TeamPanelProps) {
  const size = isTeam1 ? teamSize.team1 : teamSize.team2;
  const variants = useAccessibleVariants();
  
  // Memoize computed values
  const gridClasses = useMemo(() => getGridClasses(size), [size]);
  const avatarSizeClasses = useMemo(() => getAvatarSizeClasses(size), [size]);
  const textSizes = useMemo(() => getTextSizeClasses(size), [size]);
  const cardMaxWidth = useMemo(() => getCardMaxWidth(size), [size]);
  const { openProfile } = usePlayerProfile();
  const profileMode = variant === 'ranked' ? 'ranked' : 'cash';

  // Team names should only appear for actual team matches, not regular ranked/winamatch lobbies
  const showTeamName = useMemo(() => {
    return false;
  }, []);

  const isResultState = ['completed', 'completed_defeat', 'disputed', 'cancelled'].includes(matchState);
  
  if (hiddenContent) {
    return (
      <motion.div
        variants={variants.cardEntrance}
        className={`relative overflow-hidden rounded-2xl p-[1px] flex flex-col h-full justify-center ${isResultState ? 'min-h-[200px] sm:min-h-[280px]' : 'min-h-[280px] sm:min-h-[360px]'} ${className}`}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-winalia-rose to-winalia-violet opacity-30" />
        <div
          className={`relative flex-1 rounded-2xl bg-white dark:bg-[#1a1424] p-5 sm:p-6 flex flex-col items-center justify-center text-center`}
        >
          <div className="space-y-2">
            <p className="text-base font-semibold text-gray-900 dark:text-white">Opponent Hidden</p>
            <p className="text-sm text-gray-600 dark:text-gray-600 dark:text-white/60">Reveal your opponent to view their card.</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants.cardEntrance}
      className={`relative overflow-hidden rounded-2xl p-[1px] flex flex-col h-full justify-center ${isResultState ? 'min-h-[200px] sm:min-h-[280px]' : 'min-h-[280px] sm:min-h-[360px]'} ${className}`}
    >
      {/* Gradient border wrapper */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-winalia-rose to-winalia-violet opacity-30" />
      {/* Content wrapper */}
      <div
        className={`relative flex-1 rounded-2xl bg-gradient-to-b from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a] p-3 sm:p-5 md:p-6 flex flex-col h-full justify-center overflow-hidden ${
          showTeamName
            ? size >= 3
              ? 'pt-16 sm:pt-20'
              : 'pt-14 sm:pt-16'
            : ''
        }`}
      >
      {/* Team Header - Show when in progress - Absolutely positioned */}
      {showTeamName && (
        <div className="absolute top-4 left-5 right-5 sm:left-6 sm:right-6 z-10 flex justify-center">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white text-center">{teamName}</h3>
        </div>
      )}
      
      {/* Ready Counter - Already absolutely positioned */}
      {isTeam1 && matchState === 'ready_phase' && (
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center gap-1.5 rounded-md bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20 px-2.5 py-1">
            <span className="text-xs font-bold text-gray-900 dark:text-white">
              {players.filter(p => p.isReady).length}/{size}
            </span>
          </div>
        </div>
      )}
      
      {/* Grid wrapper with vertical centering */}
      <div className={`flex-1 w-full flex justify-center items-center ${size >= 3 ? 'px-1 sm:px-2' : 'px-4'}`}>
        <div className={`grid ${gridClasses} place-items-center w-full`}>
        {players.map((player, idx) => {
          // Only show green ready glow during ready_phase, never during in_progress or any other state
          const showGreenGlow = matchState === 'ready_phase' && player.isReady;
          // Show cancel badge when player has voted to cancel
          const hasVotedToCancel = cancelVotes.includes(player.username);
          const divisionBadge = getDivisionBadgeSrc(player.rankTier);
          const profileData = buildProfileDataFromMatchPlayer(player);
          const handleProfileOpen = () => openProfile(profileData, profileMode);
          
          return (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`w-full ${cardMaxWidth} ${size >= 3 ? 'px-0.5 sm:px-1' : 'px-2 sm:px-3'}`}
            >
              {/* Card Container with conditional glow */}
              <motion.div 
                animate={showGreenGlow ? { 
                  boxShadow: [
                    '0 0 30px rgba(32,189,127,0.3)',
                    '0 0 40px rgba(32,189,127,0.5)',
                    '0 0 30px rgba(32,189,127,0.3)'
                  ]
                } : { 
                  boxShadow: '0 0 25px rgba(201,31,181,0.3)' 
                }}
                transition={showGreenGlow ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                className={`relative ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'} p-[2px] transition-all duration-300 ${
                  showGreenGlow 
                    ? 'bg-gradient-to-r from-[#20bd7f] to-[#50caa0]' 
                    : 'bg-gradient-to-r from-winalia-rose to-winalia-violet'
                }`}
              >
                {/* Card Background */}
                <div className={`relative ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'} transition-all duration-300 ${
                  showGreenGlow 
                    ? 'bg-gradient-to-b from-gray-50 via-emerald-50 to-white dark:from-[#1a1424] dark:via-[#0d1a14] dark:to-[#0d0b1a]' 
                    : 'bg-gradient-to-b from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a]'
                } ${size >= 3 ? 'p-1.5 sm:p-2' : 'p-2.5 sm:p-3.5'} flex flex-col items-center`}>
                  {/* Avatar with ready badge */}
                  <button
                    type="button"
                    onClick={handleProfileOpen}
                    className={`relative flex-shrink-0 ${avatarSizeClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60`}
                    aria-label={`View ${player.username} profile`}
                  >
                    <div className={`absolute inset-0 overflow-hidden ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'}`}>
                      <PlayerAvatarImage
                        src={player.avatar}
                        alt={player.username}
                        sizes={size >= 3 ? '96px' : '128px'}
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    
                    {/* Ready badge - only during ready_phase */}
                    {showGreenGlow && (
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#20bd7f] to-[#19a368] shadow-lg ring-2 ring-white dark:ring-[#0d0b1a] z-10"
                      >
                        <Check className="h-3.5 w-3.5 text-gray-900 dark:text-white" strokeWidth={3} />
                      </motion.div>
                    )}
                    
                    {/* Cancel badge - when player votes to cancel */}
                    {hasVotedToCancel && (
                      <motion.div 
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg ring-2 ring-white dark:ring-[#0d0b1a] z-10"
                      >
                        <XCircle className="h-3.5 w-3.5 text-gray-900 dark:text-white" strokeWidth={3} />
                      </motion.div>
                    )}
                  </button>
                  
                  {/* Player Info */}
                  <div className={`flex flex-col items-center ${size >= 3 ? 'gap-1 mt-1.5' : 'gap-2 mt-2.5'} w-full`}>
                    <button
                      type="button"
                      onClick={handleProfileOpen}
                      className={`flex items-center justify-center gap-1 rounded-full px-2 py-0.5 text-gray-900 dark:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60 ${size >= 3 ? 'text-[11px]' : ''}`}
                      aria-label={`View ${player.username} profile`}
                    >
                      <span className={`font-bold ${textSizes.username} truncate ${size >= 3 ? 'max-w-[80px] sm:max-w-[100px]' : 'max-w-[140px]'}`}>
                        {player.username}
                      </span>
                      <span className={size >= 3 ? 'text-[10px]' : textSizes.username}>{player.countryFlag}</span>
                    </button>
                    {showRankMeta && (
                      <div className="mt-1 flex flex-col itemscenter gap-2 text-center">
                        {(player.rankTier || typeof player.rankPoints === 'number') && (
                          <div className="flex items-center justify-center gap-2">
                            {player.rankTier && (
                              divisionBadge ? (
                                <Image
                                  src={divisionBadge}
                                  alt={`${player.rankTier} badge`}
                                  width={40}
                                  height={40}
                                  className="h-10 w-10 object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
                                />
                              ) : (
                                <div className="flex items-center gap-1 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
                                  <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${getRankTierGradient(player.rankTier)} text-[10px] font-bold text-white`}>
                                    {player.rankTier.charAt(0)}
                                  </span>
                                  {player.rankTier}
                                </div>
                              )
                            )}
                            {typeof player.rankPoints === 'number' && (
                              <span className="text-base font-semibold text-[#ff7edb]">
                                {player.rankPoints.toLocaleString()}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="mt-auto w-full overflow-hidden">
                      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-center">
                        <span className={`text-gray-600 dark:text-white/60 uppercase tracking-wide ${textSizes.playerId}`}>Player ID</span>
                        <div className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-2 py-0.5 text-gray-900 dark:text-white shadow-inner">
                          <p className={`font-semibold tracking-wide ${textSizes.epicId} text-gray-900 dark:text-white truncate`}>
                            {player.epicId}
                          </p>
                          <button
                            onClick={() => onCopyEpicId(player.epicId)}
                            className={`flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white/70 transition hover:bg-gray-200 dark:hover:bg-white/20 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-1 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] ${size >= 3 ? 'text-[10px]' : ''}`}
                            aria-label={`Copy Epic ID for ${player.username}`}
                            title="Copy Epic ID"
                            type="button"
                          >
                            {copiedId === player.epicId ? (
                              <Check className={`${size >= 3 ? 'h-3 w-3' : 'h-3.5 w-3.5'} text-green-400`} aria-hidden="true" />
                            ) : (
                              <Copy className={`${size >= 3 ? 'h-3 w-3' : 'h-3.5 w-3.5'} text-gray-600 dark:text-white/80`} aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
        </div>
      </div>
      </div>
    </motion.div>
  );
}

// Memoize to prevent unnecessary re-renders when parent state changes
export default memo(TeamPanel);
