import { createServerClient } from '@/lib/supabase/server-helper';
import { getDivisionByPoints, calculateRankChange } from './calculations';

/**
 * Update player rankings after a match completes
 */
export async function updatePlayerRankings(matchId: string, results: Array<{
  userId: string;
  placement: number;
  kills: number;
  pointsEarned?: number;
  earnings?: number;
}>): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerClient();

    // Get current rankings for all players in the match
    const { data: currentRankings } = await supabase
      .from('player_rankings')
      .select('*')
      .in('user_id', results.map(r => r.userId));

    // Create ranking map for quick lookup
    const rankingMap = new Map(
      currentRankings?.map(r => [r.user_id, r]) || []
    );

    // Update each player's ranking
    const updates = results.map(async (result) => {
      const current = rankingMap.get(result.userId);
      
      // Calculate new stats
      const newWins = (current?.wins || 0) + (result.placement === 1 ? 1 : 0);
      const newLosses = (current?.losses || 0) + (result.placement > 1 ? 1 : 0);
      const newPoints = (current?.points || 0) + (result.pointsEarned || 0);
      const newEarnings = (current?.earnings || 0) + (result.earnings || 0);
      
      // Calculate new division
      const newDivision = getDivisionByPoints(newPoints);
      
      // Calculate rank change
      const oldRank = current?.rank || 999;
      const newRank = oldRank; // Will be recalculated by ranking procedure
      
      // Update or insert player ranking
      if (current) {
        // Update existing
        return supabase
          .from('player_rankings')
          .update({
            wins: newWins,
            losses: newLosses,
            points: newPoints,
            earnings: newEarnings,
            division: newDivision,
            win_rate: Math.round((newWins / (newWins + newLosses)) * 100),
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', result.userId);
      } else {
        // Insert new
        return supabase
          .from('player_rankings')
          .insert({
            user_id: result.userId,
            wins: newWins,
            losses: newLosses,
            points: newPoints,
            earnings: newEarnings,
            division: newDivision,
            win_rate: Math.round((newWins / (newWins + newLosses)) * 100),
            rank: 999, // Will be recalculated
          });
      }
    });

    // Execute all updates
    await Promise.all(updates);

    // Recalculate rankings for all players
    await recalculateAllRankings();

    // Record match results
    await supabase
      .from('match_results')
      .insert(
        results.map(r => ({
          match_id: matchId,
          user_id: r.userId,
          placement: r.placement,
          kills: r.kills,
          points_earned: r.pointsEarned || 0,
          earnings: r.earnings || 0,
          created_at: new Date().toISOString(),
        }))
      );

    return { success: true };
  } catch (error) {
    console.error('Error updating player rankings:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update rankings',
    };
  }
}

/**
 * Recalculate all player rankings based on points
 */
export async function recalculateAllRankings(): Promise<void> {
  try {
    const supabase = await createServerClient();

    // Get all players ordered by points
    const { data: players } = await supabase
      .from('player_rankings')
      .select('user_id, points, rank')
      .order('points', { ascending: false });

    if (!players) return;

    // Update ranks
    const updates = players.map((player, index) => {
      const newRank = index + 1;
      const oldRank = player.rank || 999;
      
      const { change, trend } = calculateRankChange(newRank, oldRank);

      return supabase
        .from('player_rankings')
        .update({
          rank: newRank,
          change,
          trend,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', player.user_id);
    });

    await Promise.all(updates);
  } catch (error) {
    console.error('Error recalculating rankings:', error);
  }
}

/**
 * Award points based on placement
 */
export function calculatePoints(placement: number, totalPlayers: number): number {
  const basePoints = Math.max(0, totalPlayers - placement);
  const placementBonus = placement === 1 ? 50 : placement <= 3 ? 25 : 0;
  return basePoints + placementBonus;
}

/**
 * Award earnings based on placement (for cash matches)
 */
export function calculateEarnings(placement: number, prizePool: number): number {
  const percentages = [0.4, 0.25, 0.15, 0.1, 0.05]; // Top 5 placements
  const percentage = percentages[placement - 1] || 0;
  return Math.round(prizePool * percentage);
}
