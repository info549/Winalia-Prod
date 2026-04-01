/**
 * Match Actions - Business logic for match state transitions
 * Based on the WinaMatch flowchart
 */

import {
  Match,
  MatchStatus,
  MatchOutcome,
  PlayerAction,
  MATCH_TIMERS,
  resolveMatchOutcome,
} from '@/types/match';

/**
 * Create a new match with initial state
 */
export function createMatch(
  matchData: Partial<Match>,
  hostId: string
): Match {
  const now = new Date();
  const joinDeadline = new Date(now.getTime() + MATCH_TIMERS.JOIN_TIMEOUT * 1000);

  return {
    id: matchData.id || generateMatchId(),
    status: MatchStatus.WAITING_FOR_OPPONENT,
    visibility: matchData.visibility || 'public',
    gameMode: matchData.gameMode || 'Realistic',
    region: matchData.region || 'EU',
    platform: matchData.platform || 'Any',
    teamSize: matchData.teamSize || '1v1',
    firstTo: matchData.firstTo || 5,
    entryFee: matchData.entryFee || 0,
    prize: matchData.prize || 0,
    lootType: matchData.lootType,
    loadoutSelectionEnabled: matchData.gameMode?.toLowerCase() === 'realistic',
    host: matchData.host!,
    createdAt: now,
    joinDeadline,
    hostAccepted: false,
    opponentAccepted: false,
    voteCancelCount: 0,
    rematchRequested: false,
  } as Match;
}

/**
 * Handle opponent joining the match
 */
export function handleOpponentJoin(
  match: Match,
  opponent: any
): Match {
  const now = new Date();
  const acceptanceDeadline = new Date(now.getTime() + MATCH_TIMERS.ACCEPTANCE_WINDOW * 1000);

  return {
    ...match,
    status: MatchStatus.OPPONENT_FOUND,
    opponent,
    acceptanceDeadline,
  };
}

/**
 * Handle player accepting the match
 */
export function handlePlayerAccept(
  match: Match,
  playerId: string
): Match {
  const isHost = match.host.id === playerId;
  const updatedMatch = {
    ...match,
    hostAccepted: isHost ? true : match.hostAccepted,
    opponentAccepted: !isHost ? true : match.opponentAccepted,
  };

  // If both players accepted, start the match
  if (updatedMatch.hostAccepted && updatedMatch.opponentAccepted) {
    return {
      ...updatedMatch,
      status: MatchStatus.MATCH_STARTED,
      acceptanceDeadline: undefined,
    };
  }

  return {
    ...updatedMatch,
    status: MatchStatus.PENDING_ACCEPTANCE,
  };
}

/**
 * Handle player unaccepting the match
 */
export function handlePlayerUnaccept(
  match: Match,
  playerId: string
): Match {
  const isHost = match.host.id === playerId;

  return {
    ...match,
    hostAccepted: isHost ? false : match.hostAccepted,
    opponentAccepted: !isHost ? false : match.opponentAccepted,
    status: MatchStatus.OPPONENT_FOUND,
  };
}

/**
 * Handle match cancellation
 */
export function handleMatchCancel(
  match: Match,
  reason?: 'user_cancel' | 'acceptance_timeout' | 'join_timeout'
): Match {
  return {
    ...match,
    status: MatchStatus.CANCELLED,
    outcome: MatchOutcome.CANCELLED,
    acceptanceDeadline: undefined,
    joinDeadline: undefined,
    victoryResponseDeadline: undefined,
  };
}

/**
 * Handle vote to cancel during match
 */
export function handleVoteCancel(
  match: Match,
  playerId: string
): Match {
  const updatedMatch = {
    ...match,
    voteCancelCount: match.voteCancelCount + 1,
  };

  // If both players voted to cancel (2 votes), cancel the match
  if (updatedMatch.voteCancelCount >= 2) {
    return handleMatchCancel(updatedMatch, 'user_cancel');
  }

  return {
    ...updatedMatch,
    status: MatchStatus.VOTE_CANCEL_PENDING,
  };
}

/**
 * Handle victory declaration
 */
export function handleVictoryDeclaration(
  match: Match,
  playerId: string
): Match {
  const isHost = match.host.id === playerId;
  const now = new Date();
  const victoryResponseDeadline = new Date(
    now.getTime() + MATCH_TIMERS.VICTORY_RESPONSE_WINDOW * 1000
  );

  const updatedMatch = {
    ...match,
    hostDeclaration: isHost ? ('victory' as const) : match.hostDeclaration,
    opponentDeclaration: !isHost ? ('victory' as const) : match.opponentDeclaration,
    status: MatchStatus.VICTORY_DECLARED,
    victoryResponseDeadline,
  };

  // Check if both players have declared
  if (updatedMatch.hostDeclaration && updatedMatch.opponentDeclaration) {
    return resolveMatchDeclarations(updatedMatch);
  }

  return updatedMatch;
}

/**
 * Handle defeat declaration
 */
export function handleDefeatDeclaration(
  match: Match,
  playerId: string
): Match {
  const isHost = match.host.id === playerId;

  const updatedMatch = {
    ...match,
    hostDeclaration: isHost ? ('defeat' as const) : match.hostDeclaration,
    opponentDeclaration: !isHost ? ('defeat' as const) : match.opponentDeclaration,
    status: MatchStatus.DEFEAT_DECLARED,
  };

  // Check if both players have declared
  if (updatedMatch.hostDeclaration && updatedMatch.opponentDeclaration) {
    return resolveMatchDeclarations(updatedMatch);
  }

  // If one player declared defeat, the other wins
  return {
    ...updatedMatch,
    status: MatchStatus.COMPLETED,
    outcome: isHost ? MatchOutcome.DEFEAT : MatchOutcome.VICTORY,
    winner: isHost ? match.opponent : match.host,
    victoryResponseDeadline: undefined,
  };
}

/**
 * Resolve match when both players have made declarations
 */
function resolveMatchDeclarations(match: Match): Match {
  const outcome = resolveMatchOutcome(match);

  // Both declared victory - conflict
  if (outcome === MatchOutcome.DEFAULT) {
    return {
      ...match,
      status: MatchStatus.DEFAULT_DECLARED,
      outcome: MatchOutcome.DEFAULT,
      victoryResponseDeadline: undefined,
    };
  }

  // Host wins
  if (outcome === MatchOutcome.VICTORY) {
    return {
      ...match,
      status: MatchStatus.COMPLETED,
      outcome: MatchOutcome.VICTORY,
      winner: match.host,
      victoryResponseDeadline: undefined,
    };
  }

  // Opponent wins
  if (outcome === MatchOutcome.DEFEAT) {
    return {
      ...match,
      status: MatchStatus.COMPLETED,
      outcome: MatchOutcome.DEFEAT,
      winner: match.opponent,
      victoryResponseDeadline: undefined,
    };
  }

  return match;
}

/**
 * Handle rematch request
 */
export function handleRematchRequest(
  match: Match,
  playerId: string
): Match {
  return {
    ...match,
    rematchRequested: true,
  };
}

/**
 * Handle victory response timeout (15 minutes)
 */
export function handleVictoryResponseTimeout(match: Match): Match {
  // If opponent didn't respond within 15 minutes, the player who declared victory wins
  const isHostVictory = match.hostDeclaration === 'victory';

  return {
    ...match,
    status: MatchStatus.COMPLETED,
    outcome: isHostVictory ? MatchOutcome.VICTORY : MatchOutcome.DEFEAT,
    winner: isHostVictory ? match.host : match.opponent,
    victoryResponseDeadline: undefined,
  };
}

// Helper to generate match ID
function generateMatchId(): string {
  return `match_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}