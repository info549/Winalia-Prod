import { TeamSize, MatchSettings, Player, MatchState } from './types';

/**
 * Formats seconds into MM:SS format
 */
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Generates responsive grid classes based on team size
 */
export const getGridClasses = (size: number): string => {
  if (size === 1) return 'grid-cols-1 gap-4';
  if (size === 2) return 'grid-cols-2 gap-4 sm:gap-6';
  if (size === 3) return 'grid-cols-3 gap-2 sm:gap-3';
  if (size === 4) return 'grid-cols-2 gap-3 sm:gap-4';
  if (size === 5) return 'grid-cols-3 gap-2';
  if (size === 6) return 'grid-cols-3 gap-2';
  return 'grid-cols-4 gap-2';
};

/**
 * Gets padding classes based on team size
 */
export const getPaddingClasses = (size: number): string => {
  if (size === 1) return 'p-5 sm:p-6';
  if (size === 3) return 'p-3 sm:p-4';
  return 'p-4';
};

/**
 * Gets avatar size classes based on team size
 */
export const getAvatarSizeClasses = (size: number): string => {
  if (size === 1) return 'h-32 w-32 sm:h-36 sm:w-36';
  if (size === 2) return 'h-28 w-28 sm:h-32 sm:w-32';
  if (size === 3) return 'h-20 w-20 sm:h-24 sm:w-24';
  if (size === 4) return 'h-20 w-20 sm:h-24 sm:w-24';
  return 'h-16 w-16 sm:h-20 sm:w-20';
};

/**
 * Gets text size classes based on team size
 */
export const getTextSizeClasses = (size: number): { username: string; playerId: string; epicId: string } => {
  if (size >= 4) {
    return {
      username: 'text-xs',
      playerId: 'text-[9px]',
      epicId: 'text-[9px] max-w-[80px]'
    };
  }
  if (size === 3) {
    return {
      username: 'text-xs sm:text-sm',
      playerId: 'text-[9px] sm:text-[10px]',
      epicId: 'text-[9px] sm:text-[10px] max-w-[80px] sm:max-w-[90px]'
    };
  }
  return {
    username: 'text-base',
    playerId: 'text-xs',
    epicId: 'text-xs'
  };
};

/**
 * Gets max width class for player cards based on team size
 */
export const getCardMaxWidth = (size: number): string => {
  if (size === 1) return 'max-w-[280px]';
  if (size === 2) return 'max-w-[260px]';
  if (size === 3) return 'max-w-[160px] sm:max-w-[180px]';
  if (size === 4) return 'max-w-[140px] sm:max-w-[160px]';
  return 'max-w-[120px]';
};

/**
 * Gradient helper for leaderboard rank badges
 */
export const getRankTierGradient = (tier?: string): string => {
  switch (tier) {
    case 'Elite':
      return 'from-fuchsia-500 to-purple-500';
    case 'Diamond':
      return 'from-blue-500 to-cyan-400';
    case 'Platinum':
      return 'from-emerald-400 to-teal-400';
    case 'Gold':
      return 'from-amber-400 to-orange-500';
    case 'Silver':
      return 'from-slate-300 to-slate-200';
    case 'Bronze':
      return 'from-amber-600 to-orange-600';
    default:
      return 'from-slate-500 to-slate-400';
  }
};

/**
 * Gets grid classes for opponent placeholder cards (waiting/ready states)
 */
export const getOpponentGridClasses = (team2Size: number): string => {
  if (team2Size === 1) return 'grid-cols-1 max-w-xs mx-auto gap-4';
  if (team2Size === 2) return 'grid-cols-2 gap-4 sm:gap-6';
  if (team2Size === 3) return 'grid-cols-3 gap-3 sm:gap-4';
  if (team2Size === 4) return 'grid-cols-2 gap-3 sm:gap-4';
  return 'grid-cols-2 gap-4';
};

/**
 * Parse team size string to get player counts (supports "1v1", "2v2", numeric like "3", etc.)
 */
export const getTeamSize = (teamSizeString: string): TeamSize => {
  const raw = teamSizeString.toLowerCase().trim();
  const vMatch = raw.match(/(\d+)\s*v\s*(\d+)/);
  if (vMatch) {
    const a = parseInt(vMatch[1], 10) || 1;
    const b = parseInt(vMatch[2], 10) || a;
    return { team1: a, team2: b };
  }
  const num = parseInt(raw, 10);
  if (!Number.isNaN(num) && num > 0) {
    return { team1: num, team2: num };
  }
  // fallback to known keywords
  if (raw.includes('2')) return { team1: 2, team2: 2 };
  if (raw.includes('3')) return { team1: 3, team2: 3 };
  if (raw.includes('4')) return { team1: 4, team2: 4 };
  return { team1: 1, team2: 1 };
};

/**
 * Generate mock players based on team size
 */
export const generateMockPlayers = (count: number, startId: number, isTeam1: boolean): Player[] => {
  const avatars = [
    '/Avatars/Legendary/Neymar.png',
    '/Avatars/Legendary/Jake Paul.png',
    '/Avatars/Legendary/Eminem.png',
    '/Avatars/Legendary/Statham.png',
    '/Avatars/Legendary/Brady.png',
    '/Avatars/Legendary/Dicaprio.png',
    '/Avatars/Legendary/Holland.png',
    '/Avatars/Legendary/Murphy.png',
  ];
  const names = ['AGNEK', 'FAYMAY', 'SHADOW', 'BLAZE', 'FROST', 'VIPER', 'STORM', 'PHOENIX'];
  const countries = ['🇫🇷', '🇩🇪', '🇬🇧', '🇪🇸', '🇮🇹', '🇵🇹', '🇳🇱', '🇧🇪'];
  const tiers = ['Elite', 'Diamond', 'Platinum', 'Gold', 'Silver'];
  const baseRankOffset = isTeam1 ? 140 : 220;

  return Array.from({ length: count }, (_, i) => ({
    id: `${startId + i}`,
    username: names[(startId + i) % names.length],
    avatar: avatars[(startId + i) % avatars.length],
    epicId: `${names[(startId + i) % names.length]}FTN`,
    countryFlag: countries[(startId + i) % countries.length],
    isReady: false,
    leaderboardRank: baseRankOffset + startId + i + 1,
    rankTier: tiers[(startId + i) % tiers.length],
    rankPoints: Math.max(900, 1650 - (startId + i) * 18 + (isTeam1 ? 40 : 0)),
  }));
};

/**
 * Copy text to clipboard with optional callback
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
};

/**
 * Check if game mode is realistic mode
 */
export const isRealisticMode = (gameMode: string): boolean => {
  return gameMode.toLowerCase().includes('realistic');
};

/**
 * Get current step index for progress stepper based on match state
 */
export const getCurrentStepIndex = (matchState: MatchState): number => {
  switch (matchState) {
    case 'waiting': return 0;
    case 'ready_phase': return 1;
    case 'in_progress': return 2;
    case 'defeated': return 3;
    case 'victory': return 3;
    case 'opponent_victory': return 3;
    case 'disputed': return 3;
    case 'cancelled': return 3;
    case 'completed': return 4;
    case 'completed_defeat': return 4;
    default: return 0;
  }
};

/**
 * Get step status for progress stepper
 */
export const getStepStatus = (stepIndex: number, currentIndex: number): 'completed' | 'active' | 'upcoming' => {
  if (stepIndex < currentIndex) return 'completed';
  if (stepIndex === currentIndex) return 'active';
  return 'upcoming';
};
