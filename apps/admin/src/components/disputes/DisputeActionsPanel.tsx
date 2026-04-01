import React from 'react';
import { Trophy, Award, Loader2 } from 'lucide-react';
import type { Dispute } from '@/types';

interface DisputeActionsPanelProps {
  dispute: Dispute;
  onForceVictory: (playerId: string, playerUsername: string) => void;
  isSubmitting: boolean;
}

export function DisputeActionsPanel({
  dispute,
  onForceVictory,
  isSubmitting,
}: DisputeActionsPanelProps) {
  if (dispute.status === 'resolved' || dispute.status === 'closed') {
    return null;
  }

  const { match } = dispute;
  const player2Id = match.player2Id;
  const player2Username = match.player2Username;

  return (
    <div className="space-y-3">
      <h3 className="font-medium text-gray-900 dark:text-white">Dispute Resolution</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Force a victory to resolve this dispute. The winning player will receive the full payout.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={() => onForceVictory(match.player1Id, match.player1Username)}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-3 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Trophy className="w-4 h-4" />
              Award Victory: {match.player1Username}
            </>
          )}
        </button>
        
        {player2Id && player2Username && (
          <button
            onClick={() => onForceVictory(player2Id, player2Username)}
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-3 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Award className="w-4 h-4" />
                Award Victory: {match.player2Username}
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
