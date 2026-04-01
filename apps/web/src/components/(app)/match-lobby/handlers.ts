import { MatchState, MatchEvent, MatchEventType, Player } from './types';

/**
 * Creates a match event with a unique ID
 */
export const createMatchEvent = (
  type: MatchEventType,
  options: { username?: string; message?: string } = {}
): MatchEvent => {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date(),
    type,
    ...options,
  };
};

/**
 * Helper to create player joined events
 */
export const createPlayerJoinedEvent = (username: string): MatchEvent => {
  return createMatchEvent('player_joined', { username });
};

/**
 * Helper to create player ready events
 */
export const createPlayerReadyEvent = (username: string): MatchEvent => {
  return createMatchEvent('player_ready', { username });
};

/**
 * Helper to create player message events
 */
export const createPlayerMessageEvent = (username: string, message: string): MatchEvent => {
  return createMatchEvent('player_message', { username, message });
};

/**
 * Helper to create victory declared events
 */
export const createVictoryDeclaredEvent = (username: string): MatchEvent => {
  return createMatchEvent('victory_declared', { username });
};

/**
 * Helper to create defeat declared events
 */
export const createDefeatDeclaredEvent = (username: string): MatchEvent => {
  return createMatchEvent('defeat_declared', { username });
};

/**
 * Helper to create cancel vote events
 */
export const createCancelVoteEvent = (username: string): MatchEvent => {
  return createMatchEvent('cancel_vote', { username });
};

/**
 * Helper to create cancel agreed events
 */
export const createCancelAgreedEvent = (username: string): MatchEvent => {
  return createMatchEvent('cancel_agreed', { username });
};

/**
 * Helper to create match cancelled events
 */
export const createMatchCancelledEvent = (): MatchEvent => {
  return createMatchEvent('match_cancelled');
};

/**
 * Helper to create match started events
 */
export const createMatchStartedEvent = (): MatchEvent => {
  return createMatchEvent('match_started');
};

/**
 * Helper to create match created events
 */
export const createMatchCreatedEvent = (): MatchEvent => {
  return createMatchEvent('match_created');
};

/**
 * Helper to create victory under review events
 */
export const createVictoryUnderReviewEvent = (username: string): MatchEvent => {
  return createMatchEvent('victory_under_review', { username });
};

/**
 * Helper to create opponent declared victory events
 */
export const createOpponentDeclaredVictoryEvent = (username: string): MatchEvent => {
  return createMatchEvent('opponent_declared_victory', { username });
};

/**
 * Helper to create match disputed events
 */
export const createMatchDisputedEvent = (): MatchEvent => {
  return createMatchEvent('match_disputed');
};

/**
 * Helper to create match completed events
 */
export const createMatchCompletedEvent = (): MatchEvent => {
  return createMatchEvent('match_completed');
};

/**
 * Helper to create match completed defeat events
 */
export const createMatchCompletedDefeatEvent = (): MatchEvent => {
  return createMatchEvent('match_completed_defeat');
};
