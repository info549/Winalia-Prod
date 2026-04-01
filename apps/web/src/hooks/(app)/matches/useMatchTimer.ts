/**
 * Custom hook for managing match timers
 * Handles acceptance windows, join timeouts, and victory response timers
 */

import { useState, useEffect, useCallback } from 'react';
import { Match, MatchStatus, MATCH_TIMERS, getRemainingTime } from '@/types/match';

interface UseMatchTimerResult {
  remainingTime: number;
  isExpired: boolean;
  formattedTime: string;
}

export function useMatchTimer(
  match: Match | null,
  timerType: 'acceptance' | 'join' | 'victoryResponse'
): UseMatchTimerResult {
  const [remainingTime, setRemainingTime] = useState(0);
  const [isExpired, setIsExpired] = useState(false);

  const getDeadline = useCallback(() => {
    if (!match) return null;

    switch (timerType) {
      case 'acceptance':
        return match.acceptanceDeadline;
      case 'join':
        return match.joinDeadline;
      case 'victoryResponse':
        return match.victoryResponseDeadline;
      default:
        return null;
    }
  }, [match, timerType]);

  useEffect(() => {
    const deadline = getDeadline();
    if (!deadline) {
      setRemainingTime(0);
      setIsExpired(false);
      return;
    }

    // Update immediately
    const updateTimer = () => {
      const remaining = getRemainingTime(deadline);
      setRemainingTime(remaining);
      setIsExpired(remaining === 0);
    };

    updateTimer();

    // Update every second
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [getDeadline]);

  const formattedTime = formatTime(remainingTime);

  return {
    remainingTime,
    isExpired,
    formattedTime,
  };
}

function formatTime(seconds: number): string {
  if (seconds <= 0) return '0:00';

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Hook to handle automatic match cancellation based on timers
 */
export function useMatchAutoCancel(
  match: Match | null,
  onCancel: (reason: 'acceptance_timeout' | 'join_timeout') => void
) {
  const acceptanceTimer = useMatchTimer(match, 'acceptance');
  const joinTimer = useMatchTimer(match, 'join');

  useEffect(() => {
    if (!match) return;

    // Check acceptance timeout
    if (
      match.status === MatchStatus.PENDING_ACCEPTANCE &&
      acceptanceTimer.isExpired
    ) {
      onCancel('acceptance_timeout');
    }

    // Check join timeout
    if (
      match.status === MatchStatus.WAITING_FOR_OPPONENT &&
      joinTimer.isExpired
    ) {
      onCancel('join_timeout');
    }
  }, [match, acceptanceTimer.isExpired, joinTimer.isExpired, onCancel]);
}