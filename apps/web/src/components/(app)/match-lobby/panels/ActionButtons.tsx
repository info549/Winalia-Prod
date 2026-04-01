'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { MatchState } from '../types';
import { formatTime as formatTimeUtil } from '../utils';

export interface ActionButtonsProps {
  matchState: MatchState;
  readyCountdown: number;
  currentPlayerReady: boolean;
  declaredVictory: boolean;
  declaredDefeat: boolean;
  votedToCancel: boolean;
  requestedRematch: boolean;
  shareSuccess: boolean;
  disabled?: boolean;
  formatTime?: (seconds: number) => string; // Optional, falls back to util
  onReady: () => void;
  onUnaccept: () => void;
  onDeclareWin: () => void;
  onRemoveVictory: () => void;
  onDeclareLoss: () => void;
  onRemoveDefeat: () => void;
  onVoteCancel: () => void;
  onRemoveCancel: () => void;
  onShareMatch: () => void;
  onCancel: () => void;
  onBackToMatches: () => void;
  onPlayAgain: () => void;
  onRequestRematch: () => void;
  onSetMatchState: (state: MatchState) => void;
  onShowEvidenceModal: () => void;
  onNavigateToMatches: () => void;
  className?: string;
  variant?: 'cash' | 'ranked';
  onRevealOpponent?: () => void;
  opponentRevealed?: boolean;
}

function ActionButtons({
  matchState,
  readyCountdown,
  currentPlayerReady,
  declaredVictory,
  declaredDefeat,
  votedToCancel,
  requestedRematch,
  shareSuccess,
  disabled = false,
  formatTime = formatTimeUtil,
  onReady,
  onUnaccept,
  onDeclareWin,
  onRemoveVictory,
  onDeclareLoss,
  onRemoveDefeat,
  onVoteCancel,
  onRemoveCancel,
  onShareMatch,
  onCancel,
  onBackToMatches,
  onPlayAgain,
  onRequestRematch,
  onSetMatchState,
  onShowEvidenceModal,
  onNavigateToMatches,
  className = '',
  variant = 'cash',
  onRevealOpponent,
  opponentRevealed = false,
}: ActionButtonsProps) {
  const isRanked = variant === 'ranked';
  const backButtonLabel = isRanked ? 'Back to Ranked' : 'Back to Matches';
  const buttonBaseClasses = "w-full sm:w-auto sm:flex-1 rounded-xl px-4 sm:px-5 py-2.5 text-sm sm:text-base font-bold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0a0a0f]";
  const primaryButtonClasses = `${buttonBaseClasses} bg-gradient-to-r from-winalia-rose to-winalia-violet text-white shadow-md hover:shadow-lg hover:opacity-90 focus:ring-winalia-violet/50`;
  const secondaryButtonClasses = `${buttonBaseClasses} border-2 border-gray-300 dark:border-white/10 bg-transparent text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 focus:ring-gray-300 dark:focus:ring-white/30`;
  const outlineButtonClasses = `${buttonBaseClasses} border-2 border-winalia-violet/50 bg-transparent text-winalia-violet hover:bg-winalia-violet/10 focus:ring-winalia-violet/50`;
  const goldButtonClasses = `${buttonBaseClasses} bg-[#FFD700] text-black shadow-md hover:shadow-lg hover:bg-[#FFD700]/90 focus:ring-[#FFD700]/50`;
  const greenButtonClasses = `${buttonBaseClasses} bg-[#20bd7f] text-white shadow-md hover:shadow-lg hover:bg-[#19a368] focus:ring-[#20bd7f]/50`;
  const purpleButtonClasses = `${buttonBaseClasses} bg-winalia-violet text-white shadow-md hover:shadow-lg hover:bg-winalia-violet/90 focus:ring-winalia-violet/50`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className={`${className}`}
    >
      <div className="mb-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">Match result</h3>
      </div>
      
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3 pb-[env(safe-area-inset-bottom)] md:pb-0">
        {matchState === 'in_progress' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={declaredVictory ? onRemoveVictory : onDeclareWin}
              className={`${buttonBaseClasses} ${
                votedToCancel || declaredDefeat
                  ? 'border-2 border-[#20bd7f]/50 bg-transparent text-[#20bd7f] hover:bg-[#20bd7f]/10 focus:ring-[#20bd7f]/50'
                  : greenButtonClasses
              }`}
              aria-label={declaredVictory ? 'Remove victory declaration' : 'Declare victory'}
              type="button"
            >
              {declaredVictory ? 'Remove Victory' : 'Victory'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={declaredDefeat ? onRemoveDefeat : onDeclareLoss}
              className={`${buttonBaseClasses} ${
                votedToCancel || declaredVictory
                  ? 'border-2 border-winalia-violet/50 bg-transparent text-winalia-violet hover:bg-winalia-violet/10 focus:ring-winalia-violet/50'
                  : purpleButtonClasses
              }`}
              aria-label={declaredDefeat ? 'Remove defeat declaration' : 'Declare defeat'}
              type="button"
            >
              Defeat
            </motion.button>
            {!isRanked && (
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={votedToCancel ? onRemoveCancel : onVoteCancel}
                className={`${buttonBaseClasses} ${
                  votedToCancel
                    ? primaryButtonClasses
                    : outlineButtonClasses
                }`}
                aria-label={votedToCancel ? 'Remove cancel vote' : 'Vote to cancel match'}
                type="button"
              >
                {votedToCancel ? 'Remove Cancel' : 'Cancel'}
              </motion.button>
            )}
          </>
        )}

        {matchState === 'opponent_victory' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSetMatchState('disputed')}
              className={greenButtonClasses}
            >
              Victory
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSetMatchState('completed_defeat')}
              className={purpleButtonClasses}
            >
              Defeat
            </motion.button>
            {!isRanked && (
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSetMatchState('cancelled')}
                className={secondaryButtonClasses}
              >
                Cancel
              </motion.button>
            )}
          </>
        )}

        {matchState === 'disputed' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSetMatchState('completed_defeat')}
              className={purpleButtonClasses}
            >
              Defeat
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onShowEvidenceModal}
              className={secondaryButtonClasses}
            >
              Submit evidences
            </motion.button>
          </>
        )}

        {matchState === 'victory' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSetMatchState('completed')}
              className={greenButtonClasses}
            >
              Victory
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSetMatchState('completed_defeat')}
              className={purpleButtonClasses}
            >
              Defeat
            </motion.button>
            {!isRanked && (
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSetMatchState('cancelled')}
                className={secondaryButtonClasses}
              >
                Cancel
              </motion.button>
            )}
          </>
        )}

        {matchState === 'completed' && (
          isRanked ? (
            <>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className={primaryButtonClasses}
              >
                Find Next Match
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBackToMatches}
                className={outlineButtonClasses}
              >
                {backButtonLabel}
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className={goldButtonClasses}
              >
                Play Again
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBackToMatches}
                className={primaryButtonClasses}
              >
                {backButtonLabel}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRequestRematch}
                className={`${buttonBaseClasses} ${
                  requestedRematch
                    ? primaryButtonClasses
                    : secondaryButtonClasses
                }`}
              >
                {requestedRematch ? 'Cancel Request Rematch' : 'Request Rematch'}
              </motion.button>
            </>
          )
        )}

        {matchState === 'completed_defeat' && (
          isRanked ? (
            <>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className={primaryButtonClasses}
              >
                Find Next Match
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBackToMatches}
                className={outlineButtonClasses}
              >
                {backButtonLabel}
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className={goldButtonClasses}
              >
                Play Again
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onNavigateToMatches}
                className={primaryButtonClasses}
              >
                {backButtonLabel}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRequestRematch}
                className={`${buttonBaseClasses} ${
                  requestedRematch
                    ? primaryButtonClasses
                    : secondaryButtonClasses
                }`}
              >
                {requestedRematch ? 'Cancel Request Rematch' : 'Request Rematch'}
              </motion.button>
            </>
          )
        )}

        {matchState === 'defeated' && (
          isRanked ? (
            <>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className={primaryButtonClasses}
              >
                Find Next Match
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBackToMatches}
                className={outlineButtonClasses}
              >
                {backButtonLabel}
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className={primaryButtonClasses}
              >
                Play Again
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onNavigateToMatches}
                className={secondaryButtonClasses}
              >
                {backButtonLabel}
              </motion.button>
            </>
          )
        )}

        {matchState === 'cancelled' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPlayAgain}
              className={primaryButtonClasses}
            >
              Play Again
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBackToMatches}
              className={outlineButtonClasses}
            >
              {backButtonLabel}
            </motion.button>
          </>
        )}

        {matchState === 'ready_phase' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={currentPlayerReady ? onUnaccept : onReady}
              className={primaryButtonClasses}
            >
              {currentPlayerReady ? 'Unaccept match' : 'Accept match'}
            </motion.button>
            {isRanked && onRevealOpponent && !opponentRevealed && (
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRevealOpponent}
                className={secondaryButtonClasses}
              >
                Reveal Opponent
              </motion.button>
            )}
            {!isRanked && (
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onCancel}
                className={outlineButtonClasses}
              >
                Cancel
              </motion.button>
            )}
          </>
        )}

        {(matchState === 'waiting') && (
          <>
            {!isRanked && (
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onShareMatch}
                className={`${primaryButtonClasses} relative`}
              >
                {shareSuccess ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check className="h-4 w-4 sm:h-5 sm:w-5" />
                    Link Copied!
                  </span>
                ) : (
                  'Share Match'
                )}
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCancel}
              className={outlineButtonClasses}
            >
              Cancel
            </motion.button>
          </>
        )}
      </div>
    </motion.div>
  );
}

// Memoize to prevent unnecessary re-renders when parent state changes
export default memo(ActionButtons);
