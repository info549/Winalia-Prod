'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Coins, 
  Swords, 
  Target, 
  Globe, 
  Monitor, 
  Clock, 
  X, 
  Check, 
  Copy, 
  Loader2,
  AlertCircle,
  ChevronRight,
  Info,
  Users,
  User
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {
  TeamPanel,
  MatchStatePanel,
  ActionButtons,
  ProgressIndicators,
  VictoryDefeatSection,
  MatchChatPanel,
  RankedVictoryModal,
  RankedDefeatModal,
  EvidenceModal,
  RulesModal,
  RevealOpponentModal,
  MatchInfoCard,
  MapCodeCard,
  MatchState,
  MatchSettings,
  Player,
  TeamSize,
  MatchEvent,
  getTeamSize,
  generateMockPlayers,
  copyToClipboard,
  getCurrentStepIndex,
  getStepStatus,
  formatTime,
  useModals,
  useCopyState,
  useKeyboardShortcuts,
  useMatchActions,
  createPlayerJoinedEvent,
  createPlayerMessageEvent,
  createMatchCreatedEvent,
  createOpponentDeclaredVictoryEvent,
  createMatchCompletedEvent,
} from '@/components/(app)/match-lobby';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  }
};

const stepperContainer = {
  hidden: { opacity: 0, y: 8 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { staggerChildren: 0.08, delayChildren: 0.12 }
  },
};

const stepperItem = {
  hidden: { opacity: 0, scale: 0.9, y: 6 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } },
};

// Progress steps for the stepper
const progressSteps = [
  { id: 'waiting', label: 'Waiting', number: 1 },
  { id: 'ready', label: 'Ready', number: 2 },
  { id: 'in_game', label: 'In game', number: 3 },
  { id: 'result', label: 'Result', number: 4 },
  { id: 'completed', label: 'Completed', number: 5 },
];

const formatElapsedQueueTime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const padded = [hrs, mins, secs]
    .map((value, idx) => (idx === 0 && hrs === 0 ? null : String(value).padStart(2, '0')))
    .filter(Boolean) as string[];

  if (padded.length === 0) {
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  if (hrs === 0) {
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export default function MatchLobbyPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params.id as string;

  // State
  const [matchState, setMatchState] = useState<MatchState>('waiting');
  const [countdown, setCountdown] = useState(600); // 10 minutes for waiting
  const [readyCountdown, setReadyCountdown] = useState(120); // 2 minutes for ready phase
  const [queueElapsedSeconds, setQueueElapsedSeconds] = useState(0);
  const [currentPlayerReady, setCurrentPlayerReady] = useState(false);
  const [votedToCancel, setVotedToCancel] = useState(false);
  const [cancelVotes, setCancelVotes] = useState<string[]>([]); // Array of player names who voted to cancel
  const [declaredVictory, setDeclaredVictory] = useState(false);
  const [declaredDefeat, setDeclaredDefeat] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [victoryCountdown, setVictoryCountdown] = useState(900); // 15 minutes for opponent to respond
  const [opponentVictoryCountdown, setOpponentVictoryCountdown] = useState(900); // 15 minutes to confirm opponent's victory
  const [requestedRematch, setRequestedRematch] = useState(false);
  const [opponentRevealed, setOpponentRevealed] = useState(false);
  const [snipesBalance, setSnipesBalance] = useState(5);
  const snipeRevealCost = 1;

  // Use custom hooks for state management
  const modals = useModals();
  const copyState = useCopyState();

  const [matchEvents, setMatchEvents] = useState<MatchEvent[]>([
    createMatchCreatedEvent()
  ]);

  // Match settings (ranked defaults)
  const [matchSettings, setMatchSettings] = useState<MatchSettings>({
    id: matchId,
    prize: 24.7,
    entry: 13,
    gameMode: '1v1 Realistic',
    firstTo: 5,
    region: 'EU',
    platform: 'PC',
    visibility: 'Public',
    teamSize: '1v1',
    lootType: 'Standard',
    createdAt: new Date(),
  });

  // Parse team size using utility function
  const teamSize = getTeamSize(matchSettings.teamSize);

  // Team 1 (current player's team)
  const [team1Players, setTeam1Players] = useState<Player[]>(
    generateMockPlayers(teamSize.team1, 0, true)
  );

  // Team 2 (opponent team) - null when waiting
  const [team2Players, setTeam2Players] = useState<Player[] | null>(null);

  // Team names for realistic mode
  const [team1Name, setTeam1Name] = useState(matchSettings.teamSelection || 'Team Alpha');
  const [team2Name, setTeam2Name] = useState<string | null>(null);

  // When match settings change (e.g., team size), regenerate team rosters
  useEffect(() => {
    const size = getTeamSize(matchSettings.teamSize);
    setTeam1Players(generateMockPlayers(size.team1, 0, true));
    setTeam2Players(null);
    setTeam2Name(null);
    setTeam1Name(matchSettings.teamSelection || 'Team Alpha');
  }, [matchSettings.teamSize, matchSettings.teamSelection]);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      if (matchState === 'waiting') {
        setCountdown(prev => {
          if (prev <= 0) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      } else if (matchState === 'ready_phase') {
        setReadyCountdown(prev => {
          if (prev <= 0) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      } else if (matchState === 'victory') {
        setVictoryCountdown(prev => {
          if (prev <= 0) {
            clearInterval(timer);
            // Simulate opponent accepting defeat after timer expires
            setMatchState('completed');
            return 0;
          }
          return prev - 1;
        });
      } else if (matchState === 'opponent_victory') {
        setOpponentVictoryCountdown(prev => {
          if (prev <= 0) {
            clearInterval(timer);
            // Auto-accept opponent's victory if timer expires
            setMatchState('completed_defeat');
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [matchState]);

  useEffect(() => {
    if (matchState === 'waiting') {
      setQueueElapsedSeconds(0);
    }
  }, [matchState]);

  useEffect(() => {
    if (matchState !== 'waiting' && matchState !== 'ready_phase') return;
    const interval = setInterval(() => {
      setQueueElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [matchState]);

  useEffect(() => {
    if (matchState === 'waiting') {
      setOpponentRevealed(false);
    } else if (matchState !== 'ready_phase') {
      setOpponentRevealed(true);
    }
  }, [matchState]);

  // Add system status events when match state changes
  useEffect(() => {
    if (matchState === 'opponent_victory' && team2Players) {
      const opponentName = team2Players[0]?.username || 'Opponent';
      setMatchEvents(prev => {
        // Check if event already exists to avoid duplicates
        const hasEvent = prev.some(e => e.type === 'opponent_declared_victory');
        if (!hasEvent) {
          return [...prev, createOpponentDeclaredVictoryEvent(opponentName)];
        }
        return prev;
      });
    } else if (matchState === 'completed') {
      setMatchEvents(prev => {
        // Check if event already exists to avoid duplicates
        const hasEvent = prev.some(e => e.type === 'match_completed');
        if (!hasEvent) {
          return [...prev, createMatchCompletedEvent()];
        }
        return prev;
      });
    }
  }, [matchState, team2Players]);

  // Simulate opponent team joining after 5 seconds (for demo) and respect team size changes
  useEffect(() => {
    const size = getTeamSize(matchSettings.teamSize);
    const joinTimer = setTimeout(() => {
      if (matchState === 'waiting') {
        const newPlayers = generateMockPlayers(size.team2, 10, false);
        setTeam2Players(newPlayers);
        setTeam2Name('Team Bravo');
        
        // Add player joined events for all team2 players
        newPlayers.forEach((player, index) => {
          setTimeout(() => {
            setMatchEvents(prev => [...prev, createPlayerJoinedEvent(player.username)]);
          }, index * 200);
        });
        
        setMatchState('ready_phase');
      }
    }, 5000);

    return () => clearTimeout(joinTimer);
  }, [matchState, matchSettings.teamSize]);

  // formatTime is now imported from utils

  // Copy match ID with better feedback
  const copyMatchId = async () => {
    await copyToClipboard(matchId);
    copyState.setCopied();
  };
  
  const copyMapCode = async () => {
    await copyToClipboard('0000-0000-0000');
    copyState.setCopied();
  };
  
  const handleSendMessage = (message: string) => {
    const currentPlayerName = team1Players[0]?.username || 'Thomas';
    setMatchEvents(prev => [...prev, createPlayerMessageEvent(currentPlayerName, message)]);
  };

  // Share match functionality
  const handleShareMatch = async () => {
    const matchUrl = `${window.location.origin}/ranked/${matchId}`;
    const shareText = `Queue up for my ranked ${matchSettings.gameMode} match on Winalia!`;
    
    // Check if Web Share API is available (mobile devices)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my Winalia match',
          text: shareText,
          url: matchUrl,
        });
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 3000);
      } catch (err) {
        // User cancelled or error occurred, fallback to clipboard
        if (err instanceof Error && err.name !== 'AbortError') {
          const success = await copyToClipboard(matchUrl);
          if (success) {
            setShareSuccess(true);
            setTimeout(() => setShareSuccess(false), 3000);
          }
        }
      }
    } else {
      // Fallback to copying to clipboard
      const success = await copyToClipboard(matchUrl);
      if (success) {
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 3000);
      }
    }
  };

  // Copy Epic ID with better feedback
  const copyEpicId = async (epicId: string) => {
    await copyToClipboard(epicId);
    copyState.setCopied(epicId);
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onEscape: () => {
      modals.victory.close();
      modals.defeat.close();
      modals.evidence.close();
    },
    onCopyMatchId: copyMatchId,
    isModalOpen: modals.victory.isOpen || modals.defeat.isOpen || modals.evidence.isOpen,
  });
          
  // Use match actions hook
      const currentPlayerName = team1Players[0]?.username || 'Thomas';
  const matchActions = useMatchActions({
    matchState,
    setMatchState,
    setCurrentPlayerReady,
    setReadyCountdown,
    setDeclaredVictory,
    setDeclaredDefeat,
    setVotedToCancel,
    setCancelVotes,
    setTeam1Players,
    setTeam2Players,
    setTeam2Name,
    setCountdown,
    setVictoryCountdown,
    setOpponentVictoryCountdown,
    setMatchEvents,
    setRequestedRematch,
    setShareSuccess,
    team1Players,
    team2Players,
    votedToCancel,
    currentPlayerName,
    modals,
    variant: 'ranked'
  });

  const yourElo = team1Players[0]?.rankPoints;
  const opponentElo = team2Players?.[0]?.rankPoints;
  const showOpponentElo = matchState !== 'waiting' && matchState !== 'ready_phase';
  const shouldMaskJoinNames = matchState === 'waiting' || (matchState === 'ready_phase' && !currentPlayerReady);

  const defeatMeta = useMemo(() => ({
    rankTier: team1Players[0]?.rankTier ?? null,
    currentElo: team1Players[0]?.rankPoints ?? null,
    eloLoss: 24,
  }), [team1Players]);

  const handleRevealOpponentRequest = () => {
    modals.revealOpponent.open();
  };

  const handleConfirmRevealOpponent = () => {
    if (snipesBalance < snipeRevealCost) return;
    setSnipesBalance((prev) => Math.max(0, prev - snipeRevealCost));
    setOpponentRevealed(true);
    modals.revealOpponent.close();
  };

  const {
    handleReady,
    handleUnaccept,
    handleCancel,
    handleBackToMatches,
    handlePlayAgain,
    handleDeclareWin,
    confirmVictory,
    handleDeclareLoss,
    confirmDefeat,
    handleVoteCancel,
    handleRemoveCancel,
  } = matchActions;

  // Get current step index and status
  const currentStepIndex = getCurrentStepIndex(matchState);
  const getStepStatusLocal = (stepIndex: number) => getStepStatus(stepIndex, currentStepIndex);

  return (
    <>
      {/* Screen reader announcements for state changes */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {matchState === 'waiting' && 'Waiting for opponents to join'}
        {matchState === 'ready_phase' && 'Ready phase - accept match to begin'}
        {matchState === 'in_progress' && 'Match in progress'}
        {matchState === 'victory' && 'Victory declared - waiting for opponent confirmation'}
        {matchState === 'opponent_victory' && 'Opponent declared victory - please confirm'}
        {matchState === 'disputed' && 'Match result disputed - both players declared victory'}
        {matchState === 'completed' && 'Match completed - victory'}
        {matchState === 'completed_defeat' && 'Match completed - defeat'}
        {matchState === 'cancelled' && 'Match cancelled'}
      </div>

      {/* Progress Stepper - Always visible */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="mx-auto max-w-4xl px-4 py-2 sm:py-3"
        role="progressbar"
        aria-label="Match progress"
        aria-valuenow={currentStepIndex + 1}
        aria-valuemin={1}
        aria-valuemax={progressSteps.length}
      >
        <div className="relative flex items-center justify-between">
          {/* Progress Line Background - positioned to connect circles */}
          <div className="absolute top-4 h-0.5 bg-gray-200 dark:bg-white/10" style={{ left: '16px', right: '16px' }}>
            {/* Animated Progress Line */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(currentStepIndex / (progressSteps.length - 1)) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
              className="h-full bg-gradient-to-r from-winalia-rose to-winalia-violet"
            />
          </div>

          {progressSteps.map((step, index) => {
            const status = getStepStatusLocal(index);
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
                    <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-r from-winalia-rose to-winalia-violet text-white shadow-[0_0_20px_rgba(201,31,181,0.4)]">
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
                    className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-[#1a1a24] text-gray-400 dark:text-white/40 ring-2 ring-gray-200 dark:ring-[#2a2a35] ring-inset transition-all"
                  >
                    <span className="text-xs font-bold">{step.number}</span>
                  </motion.div>
                )}
                <motion.p 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className={`mt-1.5 text-[10px] sm:text-xs font-medium transition-colors ${
                    status === 'upcoming' ? 'text-gray-400 dark:text-white/40' : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {step.id === 'result' && matchState === 'disputed' ? 'Disputed' : step.label}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-2 sm:py-3">
        <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1fr_320px] items-start">
          {/* Left Section - Teams */}
          <div>
            {/* Determine if using three-column layout */}
            {(() => {
              const isLargeTeam = teamSize.team1 >= 3 || teamSize.team2 >= 3;
              // Result states that show center card: completed, completed_defeat, disputed, cancelled
              const isResultState = ['completed', 'completed_defeat', 'disputed', 'cancelled'].includes(matchState);
              // All result states use two-column layout (same for all team sizes)
              const useThreeColumn = false;
              
              return (
                <>
            {/* Grid Container */}
            <div className="relative">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
                    className={`grid gap-3 sm:gap-4 ${
                      useThreeColumn 
                        ? 'md:grid-cols-3' 
                        : 'md:grid-cols-2'
                    }`}
            >
          {/* Team 1 Card */}
                    <div className={`${matchState === 'cancelled' && (!team2Players || team2Players.length === 0) ? 'col-span-1 md:col-span-2 flex justify-center' : ''}`}>
                      <TeamPanel
                        players={team1Players}
                        teamSize={teamSize}
                        teamName={team1Name}
                        matchState={matchState}
                        isTeam1={true}
                        currentPlayerReady={currentPlayerReady}
                        copiedId={copyState.copiedId}
                        onCopyEpicId={copyEpicId}
                        cancelVotes={cancelVotes}
                        showRankMeta
                        variant="ranked"
                      />
                    </div>

                    {/* Center Result Card - Only for result states (small teams) */}
                    {useThreeColumn && (
                      <div className="md:self-center h-full flex items-center">
                        <VictoryDefeatSection
                          matchState={matchState}
                          matchSettings={matchSettings}
                          victoryCountdown={victoryCountdown}
                          variant="ranked"
                          rankedMeta={defeatMeta}
                          className="w-full"
                        />
                      </div>
                    )}
            
                    {/* Center Panel - Waiting/Ready/Defeated/Opponent Victory States */}
                    {(matchState === 'waiting' || matchState === 'ready_phase' || matchState === 'defeated' || matchState === 'opponent_victory') && (
                      <MatchStatePanel
                        matchState={matchState}
                        countdown={countdown}
                        readyCountdown={readyCountdown}
                        victoryCountdown={victoryCountdown}
                        opponentVictoryCountdown={opponentVictoryCountdown}
                        teamSize={teamSize}
                        team1Players={team1Players}
                        team2Players={team2Players}
                        copiedId={copyState.copiedId}
                        onCopyEpicId={copyEpicId}
                        cancelVotes={cancelVotes}
                        showRankMeta
                        forceReveal={opponentRevealed}
                      />
                    )}

                    {/* Team 2 Panel - Show for result states, in_progress, and opponent_victory/defeated/victory */}
                    {(isResultState || matchState === 'in_progress' || matchState === 'opponent_victory' || matchState === 'defeated' || matchState === 'victory') && team2Players && (
                      <TeamPanel
                        players={team2Players}
                        teamSize={teamSize}
                        teamName={team2Name}
                        matchState={matchState}
                        isTeam1={false}
                        copiedId={copyState.copiedId}
                        onCopyEpicId={copyEpicId}
                        cancelVotes={cancelVotes}
                        showRankMeta
                        variant="ranked"
                        hiddenContent={matchState === 'ready_phase' && !opponentRevealed}
                      />
                    )}

                    {/* Status Section - Below teams for all team sizes when in result states */}
                    {isResultState && (
                      <div className={`col-span-1 ${useThreeColumn ? 'md:col-span-3' : 'md:col-span-2'}`}>
                        <VictoryDefeatSection
                          matchState={matchState}
                          matchSettings={matchSettings}
                          victoryCountdown={victoryCountdown}
                          variant="ranked"
                          rankedMeta={defeatMeta}
                        />
                      </div>
                    )}

                    {/* Action Buttons - Integrated into grid for result states */}
                    {isResultState && (
                      <div className={`col-span-1 ${useThreeColumn ? 'md:col-span-3' : 'md:col-span-2'}`}>
                        <ActionButtons
                          matchState={matchState}
                          readyCountdown={readyCountdown}
                          currentPlayerReady={currentPlayerReady}
                          declaredVictory={declaredVictory}
                          declaredDefeat={declaredDefeat}
                          votedToCancel={votedToCancel}
                          requestedRematch={requestedRematch}
                          shareSuccess={shareSuccess}
                          onReady={handleReady}
                          onUnaccept={handleUnaccept}
                          onDeclareWin={handleDeclareWin}
                          onRemoveVictory={() => setDeclaredVictory(false)}
                          onDeclareLoss={handleDeclareLoss}
                          onRemoveDefeat={() => setDeclaredDefeat(false)}
                          onVoteCancel={handleVoteCancel}
                          onRemoveCancel={handleRemoveCancel}
                          onShareMatch={handleShareMatch}
                          onCancel={handleCancel}
                          onBackToMatches={handleBackToMatches}
                          onPlayAgain={handlePlayAgain}
                          onRequestRematch={() => setRequestedRematch(!requestedRematch)}
                          onSetMatchState={setMatchState}
                          onShowEvidenceModal={() => modals.evidence.open()}
                          onNavigateToMatches={() => router.push('/ranked')}
                          variant="ranked"
                          onRevealOpponent={handleRevealOpponentRequest}
                          opponentRevealed={opponentRevealed}
                        />
                      </div>
                    )}
          </motion.div>
                      </div>
                      
                      {/* Stopwatch - Below containers, centered for waiting/ready phases */}
                      {(matchState === 'waiting' || matchState === 'ready_phase') && (
                        <motion.div 
                          className="flex items-center justify-center py-3"
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
                        >
                          <div className="relative flex items-center gap-2.5 rounded-full px-4 py-2.5 backdrop-blur-sm">
                            {/* Gradient border */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-winalia-rose to-winalia-violet p-[2px]">
                              <div className="h-full w-full rounded-full bg-gradient-to-r from-winalia-rose/20 via-winalia-violet/20 to-winalia-rose/20 dark:from-winalia-rose/40 dark:via-winalia-violet/40 dark:to-winalia-rose/40" />
                            </div>
                            {/* Outer glow */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-winalia-rose/20 to-winalia-violet/20 dark:from-winalia-rose/30 dark:to-winalia-violet/30 blur-xl -z-10 animate-pulse" style={{ animationDuration: '2s' }} />
                            <Clock className="h-4 w-4 text-gray-900 dark:text-white flex-shrink-0 relative z-10" aria-hidden="true" />
                            <span className="text-xs font-semibold text-gray-900 dark:text-white relative z-10">Searching time</span>
                            <motion.span 
                              key={queueElapsedSeconds}
                              initial={{ scale: 1 }}
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{ duration: 0.3 }}
                              className="text-sm font-bold text-gray-900 dark:text-white tabular-nums relative z-10"
                            >
                              {formatElapsedQueueTime(queueElapsedSeconds)}
                            </motion.span>
                          </div>
                        </motion.div>
                      )}
                </>
              );
            })()}

            {/* Progress Indicators - Below containers for victory/opponent_victory */}
            {(matchState === 'victory' || matchState === 'opponent_victory') && (
              <div className="flex justify-center py-3">
                <ProgressIndicators
                  matchState={matchState}
                  victoryCountdown={victoryCountdown}
                  opponentVictoryCountdown={opponentVictoryCountdown}
                />
              </div>
            )}

            {/* Match Result Section - Only for non-result states */}
          {!['completed', 'completed_defeat', 'disputed', 'cancelled'].includes(matchState) && (
            <ActionButtons
              matchState={matchState}
              readyCountdown={readyCountdown}
              currentPlayerReady={currentPlayerReady}
              declaredVictory={declaredVictory}
              declaredDefeat={declaredDefeat}
              votedToCancel={votedToCancel}
              requestedRematch={requestedRematch}
              shareSuccess={shareSuccess}
              onReady={handleReady}
              onUnaccept={handleUnaccept}
              onDeclareWin={handleDeclareWin}
              onRemoveVictory={() => setDeclaredVictory(false)}
              onDeclareLoss={handleDeclareLoss}
              onRemoveDefeat={() => setDeclaredDefeat(false)}
              onVoteCancel={handleVoteCancel}
              onRemoveCancel={handleRemoveCancel}
              onShareMatch={handleShareMatch}
              onCancel={handleCancel}
              onBackToMatches={handleBackToMatches}
              onPlayAgain={handlePlayAgain}
              onRequestRematch={() => setRequestedRematch(!requestedRematch)}
              onSetMatchState={setMatchState}
              onShowEvidenceModal={() => modals.evidence.open()}
              onNavigateToMatches={() => router.push('/winamatch')}
              variant="ranked"
              onRevealOpponent={handleRevealOpponentRequest}
              opponentRevealed={opponentRevealed}
            />
                )}
          </div>

          {/* Right Sidebar - Match Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2.5 lg:sticky lg:top-2"
          >
            {/* Match Info Card */}
            <MatchInfoCard
              matchSettings={matchSettings}
              variant="ranked"
              yourElo={yourElo}
              opponentElo={showOpponentElo ? opponentElo : undefined}
            />

            {/* Map Code Card */}
            <MapCodeCard
              mapCode="0000-0000-0000"
              copied={copyState.copied}
              onCopy={copyMapCode}
            />

            {/* Chat Panel with Rules & Support */}
            <MatchChatPanel
              matchEvents={matchEvents}
              currentPlayerName={team1Players[0]?.username || 'Thomas'}
              onSendMessage={handleSendMessage}
              gameMode={matchSettings.gameMode}
              onRulesClick={() => modals.rules.open()}
              onDiscordClick={() => window.open('https://discord.gg/winalia', '_blank')}
              maskJoinNames={shouldMaskJoinNames}
            />
          </motion.div>
        </div>

      </div>

      {/* Modals */}
      <RankedVictoryModal
        isOpen={modals.victory.isOpen}
        onClose={modals.victory.close}
        onConfirm={confirmVictory}
        currentElo={team1Players[0]?.rankPoints}
        eloGain={24}
      />
      
      <RankedDefeatModal
        isOpen={modals.defeat.isOpen}
        onClose={modals.defeat.close}
        onConfirm={confirmDefeat}
        currentElo={team1Players[0]?.rankPoints}
        eloLoss={24}
      />
      
      <EvidenceModal
        isOpen={modals.evidence.isOpen}
        onClose={modals.evidence.close}
        onSubmit={(evidence) => {
                  // TODO: Send evidence to backend
          console.log('Evidence submitted:', evidence);
        }}
      />

      <RulesModal
        isOpen={modals.rules.isOpen}
        onClose={modals.rules.close}
        gameMode={matchSettings.gameMode}
        teamSize={matchSettings.teamSize}
      />

      <RevealOpponentModal
        isOpen={modals.revealOpponent.isOpen}
        onClose={modals.revealOpponent.close}
        onConfirm={handleConfirmRevealOpponent}
        snipesBalance={snipesBalance}
        snipeCost={snipeRevealCost}
      />
    </>
  );
}