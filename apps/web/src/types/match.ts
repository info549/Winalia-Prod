/**
 * Match State Types and Enums based on WinaMatch Flowchart
 * 
 * This file defines all match states, timers, and business logic constants
 * according to the complete user journey flowchart.
 */

// Match Status States
export enum MatchStatus {
  // Initial states
  WAITING_FOR_OPPONENT = 'waiting_for_opponent',
  OPPONENT_FOUND = 'opponent_found',
  
  // Acceptance phase
  PENDING_ACCEPTANCE = 'pending_acceptance', // 60s timer
  
  // Active match states
  MATCH_STARTED = 'match_started',
  
  // Outcome declaration states
  VICTORY_DECLARED = 'victory_declared', // 15min timer for opponent response
  DEFEAT_DECLARED = 'defeat_declared',
  
  // Resolution states
  CANCELLED = 'cancelled',
  DEFAULT_DECLARED = 'default_declared', // Both players declared victory - needs resolution
  COMPLETED = 'completed',
  
  // Special states
  VOTE_CANCEL_PENDING = 'vote_cancel_pending',
}

// Timer Constants (in seconds)
export const MATCH_TIMERS = {
  ACCEPTANCE_WINDOW: 60, // 60 seconds to accept match
  JOIN_TIMEOUT: 900, // 15 minutes (900s) - match cancels if no one joins
  VICTORY_RESPONSE_WINDOW: 900, // 15 minutes (900s) - opponent response time after victory declaration
} as const;

// Match visibility types
export enum MatchVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
}

// Player actions during match
export enum PlayerAction {
  ACCEPT = 'accept',
  UNACCEPT = 'unaccept',
  CANCEL = 'cancel',
  VOTE_CANCEL = 'vote_cancel',
  DECLARE_VICTORY = 'declare_victory',
  DECLARE_DEFEAT = 'declare_defeat',
  REQUEST_REMATCH = 'request_rematch',
}

// Match outcome types
export enum MatchOutcome {
  VICTORY = 'victory',
  DEFEAT = 'defeat',
  CANCELLED = 'cancelled',
  DEFAULT = 'default', // Conflict resolution needed
  TIMEOUT = 'timeout',
}

// Match interface
export interface Match {
  id: string;
  status: MatchStatus;
  visibility: MatchVisibility;
  
  // Match settings
  gameMode: string;
  region: string;
  platform: string;
  teamSize: string;
  firstTo: number;
  entryFee: number;
  prize: number;
  lootType?: string;
  
  // Loadout selection (only for Realistic mode)
  loadoutSelectionEnabled: boolean;
  
  // Players/Teams
  host: Player;
  opponent?: Player;
  teams?: Team[];
  
  // Timers
  createdAt: Date;
  acceptanceDeadline?: Date; // For 60s acceptance window
  joinDeadline?: Date; // For 15min join timeout
  victoryResponseDeadline?: Date; // For 15min response after victory declaration
  
  // Match state tracking
  hostAccepted: boolean;
  opponentAccepted: boolean;
  hostDeclaration?: 'victory' | 'defeat';
  opponentDeclaration?: 'victory' | 'defeat';
  voteCancelCount: number;
  
  // Outcome
  outcome?: MatchOutcome;
  winner?: Player;
  
  // Rematch
  rematchRequested: boolean;
  rematchMatchId?: string;
}

export interface Player {
  id: string;
  username: string;
  avatar: string;
  epicId?: string;
  countryFlag?: string;
  platform: string;
  region: string;
  isReady: boolean;
}

export interface Team {
  id: string;
  name: string;
  players: Player[];
  isReady: boolean;
}

// Helper function to check if loadout selection is available
export function isLoadoutSelectionAvailable(gameMode: string): boolean {
  return gameMode.toLowerCase() === 'realistic';
}

// Helper function to calculate remaining time
export function getRemainingTime(deadline: Date): number {
  const now = new Date();
  const remaining = Math.floor((deadline.getTime() - now.getTime()) / 1000);
  return Math.max(0, remaining);
}

// Helper function to check if match should auto-cancel
export function shouldAutoCancelMatch(match: Match): boolean {
  if (match.status === MatchStatus.WAITING_FOR_OPPONENT && match.joinDeadline) {
    return getRemainingTime(match.joinDeadline) === 0;
  }
  
  if (match.status === MatchStatus.PENDING_ACCEPTANCE && match.acceptanceDeadline) {
    return getRemainingTime(match.acceptanceDeadline) === 0;
  }
  
  return false;
}

// Helper function to determine match outcome when both players declare
export function resolveMatchOutcome(match: Match): MatchOutcome {
  const { hostDeclaration, opponentDeclaration } = match;
  
  // Both declared victory - conflict
  if (hostDeclaration === 'victory' && opponentDeclaration === 'victory') {
    return MatchOutcome.DEFAULT;
  }
  
  // Host declared victory, opponent declared defeat
  if (hostDeclaration === 'victory' && opponentDeclaration === 'defeat') {
    return MatchOutcome.VICTORY;
  }
  
  // Host declared defeat, opponent declared victory
  if (hostDeclaration === 'defeat' && opponentDeclaration === 'victory') {
    return MatchOutcome.DEFEAT;
  }
  
  // Both declared defeat (shouldn't happen, but handle it)
  if (hostDeclaration === 'defeat' && opponentDeclaration === 'defeat') {
    return MatchOutcome.DEFAULT;
  }
  
  // One player declared, waiting for other
  return MatchOutcome.TIMEOUT;
}

// Helper function to format time remaining
export function formatTimeRemaining(seconds: number): string {
  if (seconds <= 0) return '0:00';
  
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}