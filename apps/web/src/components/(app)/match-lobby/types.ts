// Match states
export type MatchState = 'waiting' | 'ready_phase' | 'in_progress' | 'cancelled' | 'defeated' | 'victory' | 'opponent_victory' | 'disputed' | 'completed' | 'completed_defeat';

// Player interface
export interface Player {
  id: string;
  username: string;
  avatar: string;
  epicId: string;
  countryFlag: string;
  isReady: boolean;
  leaderboardRank?: number;
  rankTier?: string;
  rankPoints?: number;
}

// Match settings interface
export interface MatchSettings {
  id: string;
  prize: number;
  entry: number;
  gameMode: string;
  firstTo: number;
  region: string;
  platform: string;
  visibility: string;
  teamSize: string;
  lootType?: string;
  teamSelection?: string;
  createdAt: Date;
}

// Team size interface
export interface TeamSize {
  team1: number;
  team2: number;
}

// Match event types
export type MatchEventType = 
  | 'match_created' 
  | 'player_joined' 
  | 'player_ready' 
  | 'player_message' 
  | 'match_started' 
  | 'victory_declared' 
  | 'defeat_declared' 
  | 'cancel_vote' 
  | 'cancel_agreed' 
  | 'match_cancelled'
  | 'victory_under_review'
  | 'opponent_declared_victory'
  | 'match_disputed'
  | 'match_completed'
  | 'match_completed_defeat';

export interface MatchEvent {
  id: string;
  timestamp: Date;
  type: MatchEventType;
  username?: string;
  message?: string;
}

// Progress step interface for stepper
export interface ProgressStep {
  id: string;
  label: string;
  number: number;
}
