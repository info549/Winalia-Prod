import { useCallback } from 'react';
import { useFireAndForgetAction } from './useOptimisticAction';

export function useMatchActions() {
  const { run, isSubmitting, error } = useFireAndForgetAction();

  // Force victory for a player
  const forceVictory = useCallback(
    async (matchId: string, playerId: string, playerUsername: string): Promise<boolean> => {
      if (!confirm(`Force victory for ${playerUsername}? This will complete the match and award the win.`)) {
        return false;
      }
      return run({
        toast: { title: 'Victory Forced', message: `${playerUsername} has been awarded the victory` },
        errorToast: { title: 'Action Failed', message: 'Failed to force victory' },
      });
    },
    [run]
  );

  // Cancel match
  const cancelMatch = useCallback(
    async (matchId: string): Promise<boolean> => {
      if (!confirm('Cancel this match? Wagers will be refunded to both players.')) {
        return false;
      }
      return run({
        toast: { title: 'Match Cancelled', message: 'Match has been cancelled and wagers refunded' },
        errorToast: { title: 'Cancellation Failed', message: 'Failed to cancel match' },
      });
    },
    [run]
  );

  // Reset match result
  const resetResult = useCallback(
    async (matchId: string): Promise<boolean> => {
      if (!confirm('Reset match result? This will allow players to re-declare victory.')) {
        return false;
      }
      return run({
        toast: { title: 'Result Reset', message: 'Match result has been reset' },
        errorToast: { title: 'Reset Failed', message: 'Failed to reset result' },
      });
    },
    [run]
  );

  return {
    forceVictory,
    cancelMatch,
    resetResult,
    isSubmitting,
    error,
  };
}
