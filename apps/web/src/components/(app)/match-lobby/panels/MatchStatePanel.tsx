'use client';

import { memo, useMemo, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { X, AlertCircle, User, Check, Copy, Clock, XCircle, Shield } from 'lucide-react';
import { MatchState, TeamSize, Player } from '../types';
import { formatTime as formatTimeUtil, getGridClasses, getAvatarSizeClasses, getTextSizeClasses, getCardMaxWidth, getRankTierGradient } from '../utils';
import TeamPanel from './TeamPanel';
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

export interface MatchStatePanelProps {
  matchState: MatchState;
  countdown: number;
  readyCountdown: number;
  victoryCountdown: number;
  opponentVictoryCountdown: number;
  teamSize: TeamSize;
  team1Players?: Player[]; // For checking if all players are ready
  team2Players: Player[] | null;
  formatTime?: (seconds: number) => string; // Optional, falls back to util
  copiedId?: string | null;
  onCopyEpicId?: (epicId: string) => void;
  cancelVotes?: string[];
  className?: string;
  showRankMeta?: boolean;
  forceReveal?: boolean;
}

function MatchStatePanel({
  matchState,
  countdown,
  readyCountdown,
  victoryCountdown,
  opponentVictoryCountdown,
  teamSize,
  team1Players = [],
  team2Players,
  formatTime = formatTimeUtil,
  copiedId = null,
  onCopyEpicId,
  cancelVotes = [],
  className = '',
  showRankMeta = false,
  forceReveal = false
}: MatchStatePanelProps) {
  const variants = useAccessibleVariants();
  const shouldCenter = useMemo(
    () => ['cancelled', 'defeated', 'victory', 'opponent_victory', 'disputed'].includes(matchState),
    [matchState]
  );
  
  const readyCount = useMemo(
    () => team2Players?.filter(p => p.isReady).length || 0,
    [team2Players]
  );
  
  // Check if ALL players (both teams) are ready to reveal identities
  const allPlayersReady = useMemo(() => {
    if (!team2Players || team2Players.length === 0 || team1Players.length === 0) return false;
    const team1AllReady = team1Players.every(p => p.isReady);
    const team2AllReady = team2Players.every(p => p.isReady);
    return team1AllReady && team2AllReady;
  }, [team1Players, team2Players]);

  const readyPhaseRevealActive = matchState === 'ready_phase' && !!team2Players?.length && (forceReveal || allPlayersReady);
  const copyHandler = onCopyEpicId ?? (() => {});
  
  // Use same grid classes as TeamPanel for consistency
  const opponentGridClasses = useMemo(
    () => getGridClasses(teamSize.team2),
    [teamSize.team2]
  );
  
  // Use same utility classes as TeamPanel
  const avatarSizeClasses = useMemo(
    () => getAvatarSizeClasses(teamSize.team2),
    [teamSize.team2]
  );
  
  const textSizes = useMemo(
    () => getTextSizeClasses(teamSize.team2),
    [teamSize.team2]
  );
  
  const cardMaxWidth = useMemo(
    () => getCardMaxWidth(teamSize.team2),
    [teamSize.team2]
  );

  if (readyPhaseRevealActive && team2Players) {
    return (
      <div className={`relative ${className}`}>
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center gap-1.5 rounded-md bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20 px-2.5 py-1">
            <span className="text-xs font-bold text-gray-900 dark:text-white">
              {readyCount}/{teamSize.team2}
            </span>
          </div>
        </div>

        <TeamPanel
          players={team2Players}
          teamSize={teamSize}
          teamName={null}
          matchState={matchState}
          isTeam1={false}
          copiedId={copiedId}
          onCopyEpicId={copyHandler}
          cancelVotes={cancelVotes}
          showRankMeta={showRankMeta}
          variant="ranked"
        />
      </div>
    );
  }
  
  const size = teamSize.team2;

  // Deep purple gradient for waiting state
  const waitingBgClasses = matchState === 'waiting' 
    ? 'bg-gradient-to-b from-purple-50 via-gray-50 to-white dark:from-[#1a0f2a] dark:via-[#0d0b1a] dark:to-[#050814]'
    : 'bg-gradient-to-b from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a]';

  return (
    <motion.div
      variants={variants.cardEntrance}
      className={`relative overflow-hidden rounded-2xl p-[1px] flex flex-col h-full justify-center min-h-[280px] sm:min-h-[360px] ${className}`}
    >
      {/* Gradient border wrapper */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-winalia-rose to-winalia-violet opacity-30" />
      {/* Content wrapper */}
      <div className={`relative flex-1 rounded-2xl ${waitingBgClasses} p-3 sm:p-5 md:p-6 flex flex-col h-full justify-center overflow-hidden`}
    >
      {matchState === 'waiting' && (
        <>
          {/* Grid wrapper with vertical centering */}
          <div className={`flex-1 w-full flex justify-center items-center ${size >= 3 ? 'px-1 sm:px-2' : 'px-4'}`}>
            {/* Opponent Placeholder Cards with Spinner Tiles */}
            <div className={`grid ${opponentGridClasses} justify-items-center w-full`}>
            {Array.from({ length: teamSize.team2 }).map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1, duration: 0.3 }}
                className={`flex flex-col items-center justify-center ${size >= 3 ? 'px-0.5 sm:px-1' : 'px-2 sm:px-3'}`}
                aria-label={`Waiting for opponent slot ${idx + 1}`}
              >
                {/* Spinner Tile - Rounded rectangle with gradient border */}
                <div className={`relative w-full ${size >= 3 ? 'max-w-[100px] sm:max-w-[120px]' : 'max-w-[140px]'} aspect-[4/3] ${size >= 3 ? 'rounded-lg' : 'rounded-lg'} p-[2px] flex items-center justify-center overflow-hidden`}>
                  {/* Gradient border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-winalia-rose to-winalia-violet opacity-80" />
                  {/* Background */}
                  <div className="relative w-full h-full rounded-lg bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 dark:from-[#1a1424] dark:via-[#0d0b1a] dark:to-[#050814] flex items-center justify-center shadow-[0_0_30px_rgba(201,31,181,0.3)]">
                    {/* Animated gradient spinner */}
                    <div className={`relative ${size >= 3 ? 'w-12 h-12 sm:w-16 sm:h-16' : 'w-20 h-20'} z-10`}>
                      <div className={`absolute inset-0 rounded-full ${size >= 3 ? 'border-2 sm:border-3' : 'border-4'} border-transparent border-t-winalia-rose border-r-winalia-violet animate-spin`} style={{ animationDuration: '1s', animationTimingFunction: 'linear' }} />
                      <div className={`absolute ${size >= 3 ? 'inset-1.5' : 'inset-2'} rounded-full ${size >= 3 ? 'border-2 sm:border-3' : 'border-4'} border-transparent border-b-winalia-violet border-l-winalia-rose animate-spin`} style={{ animationDuration: '0.8s', animationTimingFunction: 'linear', animationDirection: 'reverse' }} />
                      <div className={`absolute ${size >= 3 ? 'inset-3' : 'inset-4'} rounded-full bg-gradient-to-r from-winalia-rose/20 to-winalia-violet/20 blur-sm animate-pulse`} style={{ animationDuration: '1.5s' }} />
                    </div>
                    {/* Subtle pulsing glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-winalia-rose/20 to-winalia-violet/20 rounded-lg animate-pulse" style={{ animationDuration: '2s' }} />
                  </div>
                </div>
                
                {/* Text */}
                <p className={`${size >= 3 ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} font-semibold text-gray-900 dark:text-white text-center ${size >= 3 ? 'mt-1.5 sm:mt-2' : 'mt-3'}`}>Waiting for opponent</p>
              </motion.div>
            ))}
            </div>
          </div>
        </>
      )}

      {matchState === 'ready_phase' && (
        <>
          {/* Ready Counter Header - Absolutely positioned */}
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-1.5 rounded-md bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/20 px-2.5 py-1">
              <span className="text-xs font-bold text-gray-900 dark:text-white">
                {readyCount}/{teamSize.team2}
              </span>
            </div>
          </div>
          
          {/* Grid wrapper with vertical centering */}
          <div className={`flex-1 w-full flex justify-center items-center ${size >= 3 ? 'px-1 sm:px-2' : 'px-4'}`}>
            {/* Opponent Cards - Match TeamPanel design exactly */}
            <div className={`grid ${opponentGridClasses} place-items-center w-full`}>
            {team2Players && team2Players.length > 0 ? (
              // Render player cards - anonymous until ALL players ready
              team2Players.map((player, idx) => {
                const isReady = player.isReady;
                const shouldReveal = allPlayersReady;
                const showGreenGlow = isReady && matchState === 'ready_phase'; // Never show green during in_progress
                const hasVotedToCancel = cancelVotes.includes(player.username);
                
                return (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                    className={`w-full ${cardMaxWidth} ${size >= 3 ? 'px-0.5 sm:px-1' : 'px-2 sm:px-3'}`}
                    role="group"
                    aria-label={`Opponent ${shouldReveal ? player.username + ' - ready' : isReady ? 'ready' : 'not ready'}`}
                  >
                    {/* Card Container with ready glow or neutral state */}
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
                        {showRankMeta && shouldReveal && player.leaderboardRank && (
                          <div className="absolute inset-x-0 top-2 flex justify-center">
                            <div className="inline-flex items-center gap-1 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-600 dark:text-white/80 shadow-md">
                              <span className="text-gray-600 dark:text-white/50">Rank</span>
                              <span className="text-gray-900 dark:text-white">#{player.leaderboardRank.toLocaleString()}</span>
                            </div>
                          </div>
                        )}
                        
                        {shouldReveal ? (
                          // Show actual player info only when ALL players ready
                          <>
                            {/* Avatar */}
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.4, type: "spring" }}
                              className={`relative flex-shrink-0 ${avatarSizeClasses}`}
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
                              
                              {/* Ready checkmark badge */}
                              {showGreenGlow && (
                                <motion.div 
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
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
                            </motion.div>
                            
                            {/* Player Info */}
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1, duration: 0.3 }}
                              className={`flex flex-col items-center ${size >= 3 ? 'gap-1 mt-1.5' : 'gap-2 mt-2.5'} w-full`}
                            >
                              <div className="flex items-center justify-center gap-1">
                                <p className={`font-bold text-gray-900 dark:text-white ${textSizes.username} truncate ${size >= 3 ? 'max-w-[80px] sm:max-w-[100px]' : 'max-w-[120px]'}`}>{player.username}</p>
                                <span className={size >= 3 ? 'text-[10px]' : textSizes.username}>{player.countryFlag}</span>
                              </div>
                              {showRankMeta && (
                                <div className="mt-1 flex flex-col items-center gap-1 text-center">
                                  {player.rankTier && (
                                    <div className="flex items-center gap-1 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
                                      <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${getRankTierGradient(player.rankTier)} text-[10px] font-bold text-white`}>
                                        {player.rankTier.charAt(0)}
                                      </span>
                                      {player.rankTier}
                                    </div>
                                  )}
                                  {typeof player.rankPoints === 'number' && (
                                    <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-white/5 to-white/0 px-2 py-0.5 text-[11px] font-semibold text-gray-900 dark:text-white">
                                      <Shield className="h-3.5 w-3.5 text-gray-600 dark:text-white/70" />
                                      {player.rankPoints.toLocaleString()} pts
                                    </div>
                                  )}
                                </div>
                              )}
                              <div className="mt-auto w-full">
                                <div className="flex flex-wrap items-center justify-center gap-2 text-center">
                                  <span className={`text-gray-600 dark:text-white/60 uppercase tracking-wide ${textSizes.playerId}`}>Player ID</span>
                                  <div className="inline-flex min-w-0 items-center gap-1 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-2 py-0.5 text-gray-900 dark:text-white shadow-inner">
                                    <p className={`font-semibold tracking-wide ${textSizes.epicId} text-gray-900 dark:text-white`}>
                                      {player.epicId}
                                    </p>
                                    {onCopyEpicId && (
                                      <button
                                        onClick={() => copyHandler(player.epicId)}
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
                                    )}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          </>
                        ) : (
                          // Show anonymous placeholder (ready or not ready based on showGreenGlow)
                          <>
                            {/* Anonymous Avatar - Silhouette */}
                            <div className={`relative flex-shrink-0 ${avatarSizeClasses}`}>
                              <div className={`absolute inset-0 overflow-hidden ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'} flex items-center justify-center ring-1 ${
                                showGreenGlow 
                                  ? 'bg-gradient-to-b from-[#20bd7f]/15 to-[#19a368]/10 ring-[#20bd7f]/20'
                                  : 'bg-gradient-to-b from-gray-100 to-gray-200 dark:from-winalia-violet/10 dark:to-winalia-rose/5 ring-gray-300 dark:ring-white/10'
                              }`}>
                                <motion.div
                                  animate={{ opacity: [0.3, 0.5, 0.3] }}
                                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                >
                                  <User 
                                    className={`${
                                      size === 1 ? 'h-16 w-16 sm:h-20 sm:w-20' :
                                      size >= 3 ? 'h-8 w-8 sm:h-10 sm:w-10' :
                                      'h-14 w-14 sm:h-16 sm:w-16'
                                    } ${showGreenGlow ? 'text-[#20bd7f]/40' : 'text-gray-600 dark:text-white/40'}`} 
                                    strokeWidth={2} 
                                    aria-hidden="true" 
                                  />
                                </motion.div>
                              </div>
                              
                              {/* Ready indicator (only show when ready AND in ready_phase) */}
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
                            </div>
                            
                            {/* Anonymous Placeholder text */}
                            <div className={`flex flex-col items-center ${size >= 3 ? 'gap-1 mt-1.5' : 'gap-2 mt-2.5'} w-full`}>
                              <div className="flex items-center justify-center gap-1">
                                <motion.p 
                                  animate={{ opacity: [0.3, 0.5, 0.3] }}
                                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                  className={`font-bold ${textSizes.username} truncate ${size >= 3 ? 'max-w-[80px] sm:max-w-[100px]' : 'max-w-[120px]'} ${
                                    showGreenGlow ? 'text-[#20bd7f]/60' : 'text-gray-700 dark:text-white/40'
                                  }`}
                                >
                                  {showGreenGlow ? 'Ready!' : 'Waiting...'}
                                </motion.p>
                                <span className={`${size >= 3 ? 'text-[10px]' : textSizes.username} ${showGreenGlow ? 'text-[#20bd7f]/40' : 'text-gray-700 dark:text-white/30'}`}>
                                  {showGreenGlow ? '✓' : '⏳'}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                {showGreenGlow ? (
                                  <>
                                    <div className="h-1.5 w-1.5 rounded-full bg-[#20bd7f] animate-pulse" />
                                    <p className={`text-[#20bd7f]/80 ${textSizes.playerId} text-[10px] font-bold uppercase tracking-wider`}>Ready</p>
                                    <div className="h-1.5 w-1.5 rounded-full bg-[#20bd7f] animate-pulse" style={{ animationDelay: '0.5s' }} />
                                  </>
                                ) : (
                                  <>
                                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400 dark:bg-white/20 animate-pulse" />
                                    <p className={`text-gray-700 dark:text-white/40 ${textSizes.playerId} text-[10px] font-bold uppercase tracking-wider`}>Not Ready</p>
                                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400 dark:bg-white/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
                                  </>
                                )}
                              </div>
                              <div className="flex items-center justify-center gap-0.5">
                                <p className={`font-medium italic ${textSizes.epicId} text-gray-500 dark:text-white/20 truncate`}>•••••••</p>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })
            ) : (
              // Fallback: Show placeholder cards if no players yet (matching TeamPanel design)
              Array.from({ length: teamSize.team2 }).map((_, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  className={`w-full ${cardMaxWidth} ${size >= 3 ? 'px-0.5 sm:px-1' : 'px-2 sm:px-3'}`}
                  role="group"
                  aria-label={`Waiting for opponent slot ${idx + 1}`}
                >
                  {/* Card Container */}
                  <div className={`relative ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'} p-[2px] bg-gradient-to-r from-winalia-rose to-winalia-violet shadow-[0_0_25px_rgba(201,31,181,0.3)]`}>
                    {/* Card Background */}
                    <div className={`relative ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'} bg-gradient-to-b from-gray-50 to-white dark:from-[#1a1424] dark:to-[#0d0b1a] ${size >= 3 ? 'p-1.5 sm:p-2' : 'p-2.5 sm:p-3.5'} flex flex-col items-center`}>
                      {/* Placeholder avatar */}
                      <div className={`relative flex-shrink-0 overflow-hidden ${size >= 3 ? 'rounded-xl' : 'rounded-2xl'} bg-gradient-to-b from-winalia-rose/20 to-winalia-violet/10 flex items-center justify-center ${avatarSizeClasses}`}>
                        <User 
                          className={`${
                            size === 1 ? 'h-16 w-16 sm:h-20 sm:w-20' :
                            size >= 3 ? 'h-8 w-8 sm:h-10 sm:w-10' :
                            'h-14 w-14 sm:h-16 sm:w-16'
                          } text-gray-600 dark:text-white/50`} 
                          strokeWidth={2} 
                          aria-hidden="true" 
                        />
                      </div>
                      
                      {/* Placeholder text */}
                      <div className={`flex flex-col items-center ${size >= 3 ? 'gap-1 mt-1.5' : 'gap-2 mt-2.5'} w-full`}>
                        <div className="flex items-center justify-center gap-1">
                          <p className={`font-bold ${textSizes.username} text-gray-600 dark:text-white/40 truncate ${size >= 3 ? 'max-w-[80px] sm:max-w-[100px]' : 'max-w-[120px]'}`}>...</p>
                          <span className={`${size >= 3 ? 'text-[10px]' : textSizes.username} text-gray-600 dark:text-white/40`}>🏳️</span>
                        </div>
                        <p className={`text-gray-600 dark:text-white/60 ${textSizes.playerId}`}>PLAYER ID</p>
                        <div className="flex items-center justify-center gap-0.5">
                          <p className={`font-medium italic ${textSizes.epicId} text-gray-600 dark:text-white/40 truncate`}>...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
            </div>
          </div>
        </>
      )}

      {matchState === 'cancelled' && (
        <div className="text-center px-4">
          <div className="mb-4 flex items-center justify-center">
            <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 border-2 border-gray-300 dark:border-white/20">
              <X className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 dark:text-white/60" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Match cancelled</h3>
        </div>
      )}

      {matchState === 'defeated' && (
        <div className="text-center px-4">
          <div className="mb-4 flex items-center justify-center">
            <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-red-500/10 border-2 border-red-500/30">
              <X className="h-10 w-10 sm:h-12 sm:w-12 text-red-400" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">Defeat</h3>
          <p className="text-sm text-gray-600 dark:text-white/60">You declared defeat. Better luck next time!</p>
        </div>
      )}

      {matchState === 'opponent_victory' && (
        <div className="text-center max-w-2xl mx-auto px-4">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">Confirm Match result</h3>
            <div className="bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-xl p-4 sm:p-5">
              <p className="text-sm text-gray-600 dark:text-white/70 mb-3">
                Your opponent has reported a victory, please confirm the result. Time remaining to confirm{' '}
                <span className="font-bold text-gray-900 dark:text-white">{formatTime(opponentVictoryCountdown)}</span>
              </p>
              <div className="w-full bg-gray-100 dark:bg-white/10 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-winalia-rose to-winalia-violet h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(opponentVictoryCountdown / 900) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {matchState === 'disputed' && (
        <div className="text-center max-w-2xl mx-auto px-4">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">Match result</h3>
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-600 dark:text-white/80 text-left">
                Both players reported a victory, please confirm the final result.
              </p>
            </div>
          </div>
        </div>
      )}
      </div>
    </motion.div>
  );
}

// Memoize to prevent unnecessary re-renders when parent state changes
export default memo(MatchStatePanel);
