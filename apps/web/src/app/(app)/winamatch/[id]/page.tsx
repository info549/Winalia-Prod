'use client';

import { useState, useEffect } from 'react';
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
  VictoryModal,
  DefeatModal,
  EvidenceModal,
  RulesModal,
  MatchInfoCard,
  MapCodeCard,
  ProgressStepper,
  MatchTimer,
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
import { useAccessibleVariants } from '@/constants/(app)/animations';

// Animation variants - using shared constants for consistency

// Progress steps for the stepper
const progressSteps = [
  { id: 'waiting', label: 'Waiting', number: 1 },
  { id: 'ready', label: 'Ready', number: 2 },
  { id: 'in_game', label: 'In game', number: 3 },
  { id: 'result', label: 'Result', number: 4 },
  { id: 'completed', label: 'Completed', number: 5 },
];

export default function MatchLobbyPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params.id as string;
  const variants = useAccessibleVariants();

  // TODO: Supabase - Backend integration state
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState(false); // Gate mutations while writing to DB

  // State
  const [matchState, setMatchState] = useState<MatchState>('waiting');
  // TODO: Supabase - Derive these from server timestamps (match.join_deadline, match.ready_deadline)
  // to avoid client drift. Current values are mock fallbacks.
  const [countdown, setCountdown] = useState(600); // 10 minutes for waiting
  const [readyCountdown, setReadyCountdown] = useState(120); // 2 minutes for ready phase
  const [currentPlayerReady, setCurrentPlayerReady] = useState(false);
  const [votedToCancel, setVotedToCancel] = useState(false);
  const [cancelVotes, setCancelVotes] = useState<string[]>([]); // Array of player names who voted to cancel
  const [declaredVictory, setDeclaredVictory] = useState(false);
  const [declaredDefeat, setDeclaredDefeat] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [victoryCountdown, setVictoryCountdown] = useState(900); // 15 minutes for opponent to respond
  const [opponentVictoryCountdown, setOpponentVictoryCountdown] = useState(900); // 15 minutes to confirm opponent's victory
  const [requestedRematch, setRequestedRematch] = useState(false);

  // Use custom hooks for state management
  const modals = useModals();
  const copyState = useCopyState();

  // TODO: Supabase - Replace with events from match_events table
  const [matchEvents, setMatchEvents] = useState<MatchEvent[]>([
    createMatchCreatedEvent()
  ]);

  // TODO: Supabase - Load from matches table by matchId
  // Match settings (mock data - will be replaced with Supabase fetch)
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

  // TODO: Supabase - Fetch match data, players, and events
  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        setIsLoading(true);
        setError(null);

        // TODO: Replace with Supabase query:
        // const { data: match, error: fetchError } = await supabase
        //   .from('matches')
        //   .select(`
        //     *,
        //     players:match_players(*),
        //     events:match_events(*)
        //   `)
        //   .eq('id', matchId)
        //   .maybeSingle();
        //
        // if (fetchError) throw fetchError;
        // if (!match) throw new Error('Match not found');
        //
        // if (!isMounted) return;
        //
        // setMatchSettings({
        //   id: match.id,
        //   prize: match.prize,
        //   entry: match.entry,
        //   gameMode: match.game_mode,
        //   firstTo: match.first_to,
        //   region: match.region,
        //   platform: match.platform,
        //   visibility: match.visibility,
        //   teamSize: match.team_size,
        //   lootType: match.loot_type,
        //   createdAt: new Date(match.created_at),
        // });
        //
        // setMatchState(match.state);
        // setTeam1Players(match.players.filter(p => p.is_team1));
        // setTeam2Players(match.players.filter(p => !p.is_team1));
        // setMatchEvents(match.events);
        //
        // // Derive countdowns from server deadlines
        // const now = Date.now();
        // if (match.join_deadline) {
        //   setCountdown(Math.max(0, Math.floor((new Date(match.join_deadline).getTime() - now) / 1000)));
        // }
        // if (match.ready_deadline) {
        //   setReadyCountdown(Math.max(0, Math.floor((new Date(match.ready_deadline).getTime() - now) / 1000)));
        // }

        // Mock fallback: Load from sessionStorage for now
        const storedSettings = sessionStorage.getItem(`match-${matchId}`);
        if (storedSettings) {
          try {
            const parsed = JSON.parse(storedSettings);
            if (!isMounted) return;
            setMatchSettings({
              id: matchId,
              prize: parseFloat((parsed.entryFee * 1.9).toFixed(2)),
              entry: parsed.entryFee,
              gameMode: `${parsed.teamSize} ${parsed.type}`,
              firstTo: parsed.firstTo,
              region: parsed.region,
              platform: parsed.platform,
              visibility: parsed.visibility,
              teamSize: parsed.teamSize,
              lootType: parsed.lootType || 'Standard',
              teamSelection: parsed.team || 'Team Alpha',
              createdAt: new Date(),
            });
          } catch (e) {
            console.error('Failed to parse match settings:', e);
          }
        }
      } catch (err) {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Failed to load match');
      } finally {
        if (!isMounted) return;
        setIsLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [matchId]);

  // TODO: Supabase - Subscribe to realtime match updates
  useEffect(() => {
    // TODO: Set up Supabase realtime subscription:
    // const channel = supabase
    //   .channel(`match:${matchId}`)
    //   .on(
    //     'postgres_changes',
    //     {
    //       event: '*',
    //       schema: 'public',
    //       table: 'matches',
    //       filter: `id=eq.${matchId}`,
    //     },
    //     (payload) => {
    //       // Update match state, settings, etc.
    //       setMatchState(payload.new.state);
    //       // ... update other fields
    //     }
    //   )
    //   .on(
    //     'postgres_changes',
    //     {
    //       event: '*',
    //       schema: 'public',
    //       table: 'match_players',
    //       filter: `match_id=eq.${matchId}`,
    //     },
    //     (payload) => {
    //       // Update team players
    //     }
    //   )
    //   .on(
    //     'postgres_changes',
    //     {
    //       event: 'INSERT',
    //       schema: 'public',
    //       table: 'match_events',
    //       filter: `match_id=eq.${matchId}`,
    //     },
    //     (payload) => {
    //       setMatchEvents(prev => [...prev, payload.new]);
    //     }
    //   )
    //   .subscribe();
    //
    // return () => {
    //   channel?.unsubscribe();
    // };
  }, [matchId]);

  // Parse team size using utility function
  const teamSize = getTeamSize(matchSettings.teamSize);

  // TODO: Supabase - Load from match_players table filtered by is_team1
  // Team 1 (current player's team) - mock data
  const [team1Players, setTeam1Players] = useState<Player[]>(
    generateMockPlayers(teamSize.team1, 0, true)
  );

  // TODO: Supabase - Load from match_players table filtered by !is_team1
  // Team 2 (opponent team) - null when waiting, mock data when joined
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
  
  const handleSendMessage = async (message: string) => {
    // TODO: Supabase - Insert chat message into match_events table
    // if (isMutating) return;
    // setIsMutating(true);
    // try {
    //   const { error } = await supabase
    //     .from('match_events')
    //     .insert({
    //       match_id: matchId,
    //       type: 'chat',
    //       payload: { message, author: currentPlayerName }
    //     });
    //   if (error) throw error;
    //   // Event will be added via realtime subscription
    // } finally {
    //   setIsMutating(false);
    // }
    
    const currentPlayerName = team1Players[0]?.username || 'Thomas';
    setMatchEvents(prev => [...prev, createPlayerMessageEvent(currentPlayerName, message)]);
  };

  // Share match functionality
  const handleShareMatch = async () => {
    const matchUrl = `${window.location.origin}/winamatch/${matchId}`;
    const shareText = `Join my ${matchSettings.gameMode} match on Winalia! Prize: ${matchSettings.prize.toFixed(2)} coins`;
    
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
          
  // TODO: Supabase - Wrap mutation handlers with guards and DB writes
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
  });

  // TODO: Supabase - Each action below needs DB write:
  // - handleReady: UPDATE match_players SET ready = true WHERE user_id = current_user
  // - handleUnaccept: UPDATE match_players SET ready = false WHERE user_id = current_user
  // - handleDeclareWin: UPDATE matches SET state = 'victory' WHERE id = matchId
  // - handleDeclareLoss: UPDATE matches SET state = 'completed_defeat' WHERE id = matchId
  // - handleVoteCancel: INSERT INTO match_votes (match_id, user_id, vote_type) VALUES (...)
  // - handleRemoveCancel: DELETE FROM match_votes WHERE match_id = ... AND user_id = ...
  // - handleCancel: UPDATE matches SET state = 'cancelled' WHERE id = matchId
  // - handlePlayAgain: Navigate to create match with same settings
  // - handleBackToMatches: Navigate to /winamatch
  // All mutations should check isMutating and set it during operation

  const {
    handleReady: handleReadyBase,
    handleUnaccept: handleUnacceptBase,
    handleCancel: handleCancelBase,
    handleBackToMatches,
    handlePlayAgain: handlePlayAgainBase,
    handleDeclareWin: handleDeclareWinBase,
    confirmVictory: confirmVictoryBase,
    handleDeclareLoss: handleDeclareLossBase,
    confirmDefeat: confirmDefeatBase,
    handleVoteCancel: handleVoteCancelBase,
    handleRemoveCancel: handleRemoveCancelBase,
  } = matchActions;

  // TODO: Supabase - Mutation guard wrapper
  // Wrap handlers to prevent concurrent mutations and add DB writes
  const withMutationGuard = (fn: (...args: any[]) => void | Promise<void>) => {
    return async (...args: any[]) => {
      if (isMutating) return;
      setIsMutating(true);
      try {
        await fn(...args);
      } finally {
        setIsMutating(false);
      }
    };
  };

  const handleReady = withMutationGuard(handleReadyBase);
  const handleUnaccept = withMutationGuard(handleUnacceptBase);
  const handleCancel = withMutationGuard(handleCancelBase);
  const handlePlayAgain = withMutationGuard(handlePlayAgainBase);
  const handleDeclareWin = withMutationGuard(handleDeclareWinBase);
  const confirmVictory = withMutationGuard(confirmVictoryBase);
  const handleDeclareLoss = withMutationGuard(handleDeclareLossBase);
  const confirmDefeat = withMutationGuard(confirmDefeatBase);
  const handleVoteCancel = withMutationGuard(handleVoteCancelBase);
  const handleRemoveCancel = withMutationGuard(handleRemoveCancelBase);

  // Get current step index and status
  const currentStepIndex = getCurrentStepIndex(matchState);
  const getStepStatusLocal = (stepIndex: number) => getStepStatus(stepIndex, currentStepIndex);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-winalia-violet" />
          <p className="text-sm text-gray-600 dark:text-white/80">Loading match...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <AlertCircle className="h-8 w-8 text-rose-400" />
          <p className="text-base font-semibold text-gray-900 dark:text-white">{error}</p>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/winamatch')}
            className="mt-2 rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg"
          >
            Back to Matches
          </motion.button>
        </div>
      </div>
    );
  }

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
      <ProgressStepper
        steps={progressSteps}
        currentStepIndex={currentStepIndex}
        matchState={matchState}
        getStepStatus={getStepStatusLocal}
      />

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
              variants={variants.staggerContainer}
              initial="hidden"
              animate="visible"
                    className={`grid gap-3 sm:gap-4 ${
                      useThreeColumn 
                        ? 'md:grid-cols-3' 
                        : 'md:grid-cols-2'
                    }`}
            >
          {/* Team 1 Card */}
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
                    />

                    {/* Center Result Card - Only for result states (small teams) */}
                    {useThreeColumn && (
                      <div className="md:self-center h-full flex items-center">
                        <VictoryDefeatSection
                          matchState={matchState}
                          matchSettings={matchSettings}
                          victoryCountdown={victoryCountdown}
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
                      />
                    )}

                    {/* Status Section - Below teams for all team sizes when in result states */}
                    {isResultState && (
                      <div className={`col-span-1 ${useThreeColumn ? 'md:col-span-3' : 'md:col-span-2'}`}>
                        <VictoryDefeatSection
                          matchState={matchState}
                          matchSettings={matchSettings}
                          victoryCountdown={victoryCountdown}
                        />
                      </div>
                    )}

                    {/* Action Buttons - Integrated into grid for result states */}
                    {isResultState && (
                      <div className={`col-span-1 ${useThreeColumn ? 'md:col-span-3' : 'md:col-span-2'} lg:sticky lg:bottom-0 lg:bg-white lg:pt-2 lg:z-10 dark:lg:bg-[#0a0a0f]`}>
                        <ActionButtons
                          matchState={matchState}
                          readyCountdown={readyCountdown}
                          currentPlayerReady={currentPlayerReady}
                          declaredVictory={declaredVictory}
                          declaredDefeat={declaredDefeat}
                          votedToCancel={votedToCancel}
                          requestedRematch={requestedRematch}
                          shareSuccess={shareSuccess}
                          disabled={isMutating}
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
                      />
                    </div>
                    )}
          </motion.div>
                      </div>
                      
                      {/* Timer - Below containers, centered for waiting/ready phases */}
                      {(matchState === 'waiting' || matchState === 'ready_phase') && (
                        <MatchTimer
                          countdown={matchState === 'waiting' ? countdown : readyCountdown}
                          formatTime={formatTime}
                          label="Expire in"
                        />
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
              disabled={isMutating}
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
            <MatchInfoCard matchSettings={matchSettings} />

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
            />
          </motion.div>
        </div>

      </div>

      {/* Modals */}
      <VictoryModal
        isOpen={modals.victory.isOpen}
        onClose={modals.victory.close}
        onConfirm={confirmVictory}
        matchPrize={matchSettings.prize}
      />
      
      <DefeatModal
        isOpen={modals.defeat.isOpen}
        onClose={modals.defeat.close}
        onConfirm={confirmDefeat}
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
    </>
  );
}