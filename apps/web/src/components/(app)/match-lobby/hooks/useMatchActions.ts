import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { Dispatch, SetStateAction } from 'react';
import { MatchState, MatchEvent, Player } from '../types';
import {
  createPlayerReadyEvent,
  createMatchCancelledEvent,
  createVictoryDeclaredEvent,
  createDefeatDeclaredEvent,
  createCancelVoteEvent,
  createCancelAgreedEvent,
  createMatchStartedEvent,
  createVictoryUnderReviewEvent,
  createOpponentDeclaredVictoryEvent,
  createMatchDisputedEvent,
  createMatchCompletedEvent,
  createMatchCompletedDefeatEvent,
  createMatchCreatedEvent,
} from '../handlers';

export interface UseMatchActionsConfig {
  matchState: MatchState;
  setMatchState: (state: MatchState) => void;
  setCurrentPlayerReady: (ready: boolean) => void;
  setReadyCountdown: (countdown: number) => void;
  setDeclaredVictory: (victory: boolean) => void;
  setDeclaredDefeat: (defeat: boolean) => void;
  setVotedToCancel: (voted: boolean) => void;
  setCancelVotes: Dispatch<SetStateAction<string[]>>;
  setTeam1Players: Dispatch<SetStateAction<Player[]>>;
  setTeam2Players: Dispatch<SetStateAction<Player[] | null>>;
  setTeam2Name: Dispatch<SetStateAction<string | null>>;
  setCountdown: (countdown: number) => void;
  setVictoryCountdown: (countdown: number) => void;
  setOpponentVictoryCountdown: (countdown: number) => void;
  setMatchEvents: Dispatch<SetStateAction<MatchEvent[]>>;
  setRequestedRematch: Dispatch<SetStateAction<boolean>>;
  setShareSuccess: Dispatch<SetStateAction<boolean>>;
  team1Players: Player[];
  team2Players: Player[] | null;
  votedToCancel: boolean;
  currentPlayerName: string;
  modals: {
    victory: { open: () => void };
    defeat: { open: () => void };
  };
  variant?: 'cash' | 'ranked';
}

/**
 * Custom hook for match action handlers
 * Centralizes all match-related actions and event creation
 */
export const useMatchActions = (config: UseMatchActionsConfig) => {
  const router = useRouter();
  const {
    matchState,
    setMatchState,
    setCurrentPlayerReady,
    setDeclaredVictory,
    setDeclaredDefeat,
    setVotedToCancel,
    setCancelVotes,
    setTeam1Players,
    setTeam2Players,
    setTeam2Name,
    setCountdown,
    setReadyCountdown,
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
    variant = 'cash'
  } = config;

  const handleReady = useCallback(() => {
    setCurrentPlayerReady(true);
    
    // Set team1 players ready one by one with staggered timing
    team1Players.forEach((player, index) => {
      setTimeout(() => {
        setTeam1Players(prev => 
          prev.map(p => p.id === player.id ? { ...p, isReady: true } : p)
        );
        setMatchEvents(prev => [...prev, createPlayerReadyEvent(player.username)]);
      }, index * 800); // Stagger by 800ms to show mixed states
    });
    
    // Simulate team2 players ready after a delay, also staggered
    setTimeout(() => {
      if (team2Players) {
        team2Players.forEach((player, index) => {
          setTimeout(() => {
            setTeam2Players(prev => 
              prev ? prev.map(p => p.id === player.id ? { ...p, isReady: true } : p) : prev
            );
            setMatchEvents(prev => [...prev, createPlayerReadyEvent(player.username)]);
          }, index * 800);
        });
        
        // Start match after all players ready
        const totalDelay = team2Players.length * 800 + 1000;
        setTimeout(() => {
          // Clear ready flags when match starts
          setTeam1Players(prev => prev.map(p => ({ ...p, isReady: false })));
          setTeam2Players(prev => prev ? prev.map(p => ({ ...p, isReady: false })) : prev);
          setMatchState('in_progress');
          setMatchEvents(prev => [...prev, createMatchStartedEvent()]);
        }, totalDelay);
      }
    }, 2000);
  }, [team1Players, team2Players, setCurrentPlayerReady, setTeam1Players, setTeam2Players, setMatchState, setMatchEvents]);

  const handleUnaccept = useCallback(() => {
    setCurrentPlayerReady(false);
  }, [setCurrentPlayerReady]);

  const handleCancel = useCallback(() => {
    setMatchEvents(prev => [...prev, createMatchCancelledEvent()]);
    setMatchState('cancelled');
  }, [setMatchState, setMatchEvents]);

  const handleBackToMatches = useCallback(() => {
    if (variant === 'ranked') {
      router.push('/ranked');
    } else {
      router.push('/winamatch');
    }
  }, [router, variant]);

  const handlePlayAgain = useCallback(() => {
    setMatchState('waiting');
    setTeam2Players(null);
    setTeam2Name(null);
    setCurrentPlayerReady(false);
    setDeclaredVictory(false);
    setDeclaredDefeat(false);
    setVotedToCancel(false);
    setCancelVotes([]);
    setRequestedRematch(false);
    setShareSuccess(false);
    setCountdown(600);
    setReadyCountdown(120);
    setVictoryCountdown(900);
    setOpponentVictoryCountdown(900);
    setMatchEvents([createMatchCreatedEvent()]);
    setTeam1Players(prev => prev.map(player => ({ ...player, isReady: false })));
  }, [
    setMatchState,
    setTeam2Players,
    setTeam2Name,
    setCurrentPlayerReady,
    setDeclaredVictory,
    setDeclaredDefeat,
    setVotedToCancel,
    setCancelVotes,
    setRequestedRematch,
    setShareSuccess,
    setCountdown,
    setReadyCountdown,
    setVictoryCountdown,
    setOpponentVictoryCountdown,
    setMatchEvents,
    setTeam1Players,
  ]);

  const handleDeclareWin = useCallback(() => {
    modals.victory.open();
  }, [modals.victory]);

  const confirmVictory = useCallback(() => {
    setDeclaredVictory(true);
    setMatchEvents(prev => [...prev, createVictoryDeclaredEvent(currentPlayerName)]);
    
    // Transition to victory state
    setTimeout(() => {
      setMatchState('victory');
      setVictoryCountdown(900);
      
      // Add system status message
      setMatchEvents(prev => [...prev, createVictoryUnderReviewEvent(currentPlayerName)]);

      if (variant === 'cash') {
        // Simulate opponent also declaring victory after 5 seconds (80% chance)
        setTimeout(() => {
          const shouldDispute = Math.random() > 0.2;
          if (shouldDispute && team2Players) {
            const opponentName = team2Players[0]?.username || 'Opponent';
            setMatchEvents(prev => [...prev, createVictoryDeclaredEvent(opponentName)]);
            
            setTimeout(() => {
              setMatchState('disputed');
              setMatchEvents(prev => [...prev, createMatchDisputedEvent()]);
            }, 1000);
          }
        }, 5000);
      }
    }, 1000);
  }, [currentPlayerName, team2Players, setDeclaredVictory, setMatchState, setVictoryCountdown, setMatchEvents, variant]);

  const handleDeclareLoss = useCallback(() => {
    modals.defeat.open();
  }, [modals.defeat]);

  const confirmDefeat = useCallback(() => {
    setDeclaredDefeat(true);
    setMatchEvents(prev => [...prev, createDefeatDeclaredEvent(currentPlayerName)]);
    
    setTimeout(() => {
      setMatchState('completed_defeat');
      setMatchEvents(prev => [...prev, createMatchCompletedDefeatEvent()]);
    }, 1000);
  }, [currentPlayerName, setDeclaredDefeat, setMatchState, setMatchEvents]);

  const handleVoteCancel = useCallback(() => {
    if (!votedToCancel) {
      setVotedToCancel(true);
      setCancelVotes([currentPlayerName]);
      setMatchEvents(prev => [...prev, createCancelVoteEvent(currentPlayerName)]);
      
      const allPlayers = [...team1Players, ...(team2Players || [])];
      const otherPlayers = allPlayers.filter(p => p.username !== currentPlayerName);
      
      setTimeout(() => {
        const newVotes = otherPlayers.map(p => p.username);
        setCancelVotes(prev => [...prev, ...newVotes]);
        
        newVotes.forEach((playerName, index) => {
          setTimeout(() => {
            setMatchEvents(prev => [...prev, createCancelAgreedEvent(playerName)]);
          }, index * 300);
        });
        
        setTimeout(() => {
          setMatchEvents(prev => [...prev, createMatchCancelledEvent()]);
          setMatchState('cancelled');
        }, newVotes.length * 300 + 500);
      }, 2000);
    }
  }, [votedToCancel, currentPlayerName, team1Players, team2Players, setVotedToCancel, setCancelVotes, setMatchState, setMatchEvents]);

  const handleRemoveCancel = useCallback(() => {
    setVotedToCancel(false);
    setCancelVotes([]);
  }, [setVotedToCancel, setCancelVotes]);

  return {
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
  };
};
