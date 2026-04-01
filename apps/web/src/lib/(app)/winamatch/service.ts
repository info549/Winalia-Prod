import { cache } from 'react';

export type MatchStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
export type MatchCategory = 'cash' | 'ranked' | 'tournament';

export type Match = {
  id: string;
  teamSize: string; // '1v1', '2v2', '3v3'
  type: string;
  entryFee: number;
  prize: number;
  region: string;
  platform: string;
  firstTo: string;
  status: MatchStatus;
  category: MatchCategory;
  playersRegistered: number;
  maxPlayers: number;
  timeLeft?: string;
  createdBy: string;
  createdAt: string;
};

export type FavoriteMatch = {
  id: string;
  teamSize: string;
  type: string;
  entryFee: number;
  prize: number;
  region: string;
  platform: string;
  firstTo: string;
};

// Get available matches
export const getAvailableMatches = cache(async (supabase: any, filters?: {
  category?: MatchCategory;
  region?: string;
  platform?: string;
  teamSize?: string;
}): Promise<Match[]> => {
  let query = supabase
    .from('matches')
    .select('*')
    .eq('status', 'open')
    .order('created_at', { ascending: false });
  
  if (filters?.category) {
    query = query.eq('category', filters.category);
  }
  if (filters?.region) {
    query = query.eq('region', filters.region);
  }
  if (filters?.platform) {
    query = query.eq('platform', filters.platform);
  }
  if (filters?.teamSize) {
    query = query.eq('team_size', filters.teamSize);
  }
  
  const { data, error } = await query.limit(50);
  
  if (error) {
    console.error('[MatchService] Fetch error:', error.message);
    return [];
  }
  
  return (data?.map((m: any) => ({
    id: m.id,
    teamSize: m.team_size,
    type: m.type,
    entryFee: m.entry_fee,
    prize: m.prize,
    region: m.region,
    platform: m.platform,
    firstTo: m.first_to,
    status: m.status,
    category: m.category,
    playersRegistered: m.players_registered || 0,
    maxPlayers: m.max_players,
    timeLeft: calculateTimeLeft(m.start_time),
    createdBy: m.created_by,
    createdAt: m.created_at,
  })) || []);
});

// Get user's favorite matches
export async function getFavoriteMatches(supabase: any, userId: string): Promise<FavoriteMatch[]> {
  
  const { data, error } = await supabase
    .from('favorite_matches')
    .select('match:matches(*)')
    .eq('user_id', userId);
  
  if (error) {
    console.error('[MatchService] Favorites error:', error.message);
    return [];
  }
  
  return data?.map((f: any) => ({
    id: f.match.id,
    teamSize: f.match.team_size,
    type: f.match.type,
    entryFee: f.match.entry_fee,
    prize: f.match.prize,
    region: f.match.region,
    platform: f.match.platform,
    firstTo: f.match.first_to,
  })) || [];
}

// Get match by ID
export async function getMatchById(supabase: any, matchId: string): Promise<Match | null> {
  
  const { data, error } = await supabase
    .from('matches')
    .select('*')
    .eq('id', matchId)
    .single();
  
  if (error || !data) {
    console.error('[MatchService] Get match error:', error?.message);
    return null;
  }
  
  return {
    id: data.id,
    teamSize: data.team_size,
    type: data.type,
    entryFee: data.entry_fee,
    prize: data.prize,
    region: data.region,
    platform: data.platform,
    firstTo: data.first_to,
    status: data.status,
    category: data.category,
    playersRegistered: data.players_registered || 0,
    maxPlayers: data.max_players,
    timeLeft: calculateTimeLeft(data.start_time),
    createdBy: data.created_by,
    createdAt: data.created_at,
  };
}

// Create new match
export async function createMatch(
  supabase: any,
  userId: string,
  matchData: {
    teamSize: string;
    type: string;
    entryFee: number;
    prize: number;
    region: string;
    platform: string;
    firstTo: string;
    category: MatchCategory;
    maxPlayers: number;
    startTime?: string;
  }
): Promise<{ success: boolean; matchId?: string; error?: string }> {
  
  // Check auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== userId) {
    return { success: false, error: 'Unauthorized' };
  }
  
  // Check minimum entry fee
  if (matchData.entryFee < 1) {
    return { success: false, error: 'Minimum entry fee is 1 W-Coin' };
  }
  
  // Calculate prize if not provided (typically 2x entry fee minus platform fee)
  const actualPrize = matchData.prize || Math.floor(matchData.entryFee * 1.8);
  
  const { data, error } = await supabase
    .from('matches')
    .insert({
      team_size: matchData.teamSize,
      type: matchData.type,
      entry_fee: matchData.entryFee,
      prize: actualPrize,
      region: matchData.region,
      platform: matchData.platform,
      first_to: matchData.firstTo,
      category: matchData.category,
      max_players: matchData.maxPlayers,
      status: 'open',
      players_registered: 1, // Creator is first player
      created_by: userId,
      start_time: matchData.startTime,
    })
    .select('id')
    .single();
  
  if (error) {
    console.error('[MatchService] Create error:', error.message);
    return { success: false, error: error.message };
  }
  
  // Deduct entry fee from creator
  const { creditWallet, debitWallet } = await import('@/lib/(app)/wallet/service');
  const debitResult = await debitWallet(
    userId,
    matchData.entryFee,
    'wcoins',
    'match_entry',
    `Entry fee for ${matchData.type} match`,
    data.id
  );
  
  if (!debitResult.success) {
    // Rollback match creation
    await supabase.from('matches').delete().eq('id', data.id);
    return { success: false, error: debitResult.error || 'Failed to deduct entry fee' };
  }
  
  return { success: true, matchId: data.id };
}

// Join match
export async function joinMatch(
  supabase: any,
  userId: string,
  matchId: string
): Promise<{ success: boolean; error?: string }> {
  
  // Check auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== userId) {
    return { success: false, error: 'Unauthorized' };
  }
  
  // Get match details
  const { data: match, error: matchError } = await supabase
    .from('matches')
    .select('*')
    .eq('id', matchId)
    .single();
  
  if (matchError || !match) {
    return { success: false, error: 'Match not found' };
  }
  
  if (match.status !== 'open') {
    return { success: false, error: 'Match is no longer open' };
  }
  
  if (match.players_registered >= match.max_players) {
    return { success: false, error: 'Match is full' };
  }
  
  // Check if already registered
  const { data: existing } = await supabase
    .from('match_players')
    .select('id')
    .eq('match_id', matchId)
    .eq('user_id', userId)
    .single();
  
  if (existing) {
    return { success: false, error: 'Already joined this match' };
  }
  
  // Deduct entry fee
  const { debitWallet } = await import('@/lib/(app)/wallet/service');
  const debitResult = await debitWallet(
    userId,
    match.entry_fee,
    'wcoins',
    'match_entry',
    `Entry fee for ${match.type} match`,
    matchId
  );
  
  if (!debitResult.success) {
    return { success: false, error: debitResult.error || 'Insufficient balance' };
  }
  
  // Add player to match
  const { error: joinError } = await supabase
    .from('match_players')
    .insert({
      match_id: matchId,
      user_id: userId,
    });
  
  if (joinError) {
    // Refund entry fee
    const { creditWallet } = await import('@/lib/(app)/wallet/service');
    await creditWallet(userId, match.entry_fee, 'wcoins', 'refund', 'Refund for failed match join');
    return { success: false, error: joinError.message };
  }
  
  // Update player count
  await supabase
    .from('matches')
    .update({ 
      players_registered: match.players_registered + 1,
      status: match.players_registered + 1 >= match.max_players ? 'in_progress' : 'open',
    })
    .eq('id', matchId);
  
  return { success: true };
}

// Add match to favorites
export async function addToFavorites(
  supabase: any,
  userId: string,
  matchId: string
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('favorite_matches')
    .insert({
      user_id: userId,
      match_id: matchId,
    });
  
  if (error) {
    if (error.code === '23505') { // Unique violation
      return { success: false, error: 'Match already in favorites' };
    }
    return { success: false, error: error.message };
  }
  
  return { success: true };
}

// Remove from favorites
export async function removeFromFavorites(
  supabase: any,
  userId: string,
  matchId: string
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('favorite_matches')
    .delete()
    .eq('user_id', userId)
    .eq('match_id', matchId);
  
  if (error) {
    return { success: false, error: error.message };
  }
  
  return { success: true };
}

// Get user's match history
export async function getUserMatchHistory(
  supabase: any,
  userId: string
): Promise<{
  id: string;
  type: string;
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
}[]> {
  const { data, error } = await supabase
    .from('match_results')
    .select('*, match:matches(type)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);
  
  if (error) {
    console.error('[MatchService] History error:', error.message);
    return [];
  }
  
  return data?.map((r: any) => ({
    id: r.match_id,
    type: r.match?.type || 'Unknown',
    opponent: r.opponent_name,
    result: r.result,
    reward: r.reward,
    date: new Date(r.created_at).toLocaleDateString(),
  })) || [];
}

// Helper to calculate time left
function calculateTimeLeft(startTime?: string): string | undefined {
  if (!startTime) return undefined;
  
  const start = new Date(startTime);
  const now = new Date();
  const diffMs = start.getTime() - now.getTime();
  
  if (diffMs <= 0) return 'Live';
  
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  
  if (diffHours > 0) {
    return `${diffHours}h ${diffMins % 60}m`;
  }
  return `${diffMins}m`;
}
