import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { Dispute, DisputeStatus } from '@/types';

// ── Typed action map ──────────────────────────────────────────────────
type DisputesDispatch =
  | { type: 'UPDATE_STATUS'; disputeId: string; status: DisputeStatus; resolution?: string; resolvedBy?: string; resolvedAt?: string }
  | { type: 'FORCE_VICTORY'; disputeId: string; winnerId: string; winnerUsername: string; resolution: string; resolvedBy: string; resolvedAt: string }
  | { type: 'ROLLBACK'; disputes: Dispute[] };

interface UseDisputeActionsOptions {
  disputes: Dispute[];
  dispatch: React.Dispatch<DisputesDispatch>;
}

export function useDisputeActions({ disputes, dispatch }: UseDisputeActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<DisputesDispatch>(dispatch);

  // Force victory for a player in dispute
  const forceVictory = useCallback(
    async (disputeId: string, playerId: string, playerUsername: string): Promise<boolean> => {
      if (!confirm(`Force victory for ${playerUsername}? This will resolve the dispute and award the match.`)) {
        return false;
      }

      const now = new Date().toISOString();
      return run({
        optimistic: {
          type: 'FORCE_VICTORY',
          disputeId,
          winnerId: playerId,
          winnerUsername: playerUsername,
          resolution: `Admin awarded victory to ${playerUsername}`,
          resolvedBy: 'Admin',
          resolvedAt: now,
        },
        rollback: { type: 'ROLLBACK', disputes: [...disputes] },
        toast: { title: 'Dispute Resolved', message: `Victory awarded to ${playerUsername}` },
        errorToast: { title: 'Action Failed', message: 'Failed to force victory' },
      });
    },
    [run, disputes]
  );

  // Mark dispute as resolved
  const markResolved = useCallback(
    async (disputeId: string, resolution: string): Promise<boolean> => {
      const now = new Date().toISOString();
      return run({
        optimistic: {
          type: 'UPDATE_STATUS',
          disputeId,
          status: 'resolved',
          resolution,
          resolvedBy: 'Admin',
          resolvedAt: now,
        },
        rollback: { type: 'ROLLBACK', disputes: [...disputes] },
        toast: { title: 'Dispute Resolved', message: 'Dispute has been marked as resolved' },
        errorToast: { title: 'Action Failed', message: 'Failed to resolve dispute' },
      });
    },
    [run, disputes]
  );

  // Update dispute status directly
  const updateStatus = useCallback(
    async (disputeId: string, status: DisputeStatus): Promise<boolean> => {
      const now = new Date().toISOString();
      const resolvedStatuses: DisputeStatus[] = ['resolved', 'closed'];
      
      return run({
        optimistic: {
          type: 'UPDATE_STATUS',
          disputeId,
          status,
          resolution: resolvedStatuses.includes(status) ? `Status changed to ${status} by admin` : undefined,
          resolvedBy: resolvedStatuses.includes(status) ? 'Admin' : undefined,
          resolvedAt: resolvedStatuses.includes(status) ? now : undefined,
        },
        rollback: { type: 'ROLLBACK', disputes: [...disputes] },
        toast: { title: 'Status Updated', message: `Dispute status changed to ${status}` },
        errorToast: { title: 'Update Failed', message: 'Failed to update dispute status' },
      });
    },
    [run, disputes]
  );

  return {
    forceVictory,
    markResolved,
    updateStatus,
    isSubmitting,
    error,
  };
}
