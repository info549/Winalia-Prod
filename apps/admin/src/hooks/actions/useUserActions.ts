import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { User, PremiumTier, BanDuration } from '@/types';

// ── Typed action map ──────────────────────────────────────────────────
type UsersDispatch =
  | { type: 'BAN_USER'; userId: string; banInfo: User['banInfo'] }
  | { type: 'UNBAN_USER'; userId: string }
  | { type: 'UPDATE_PREMIUM'; userId: string; premiumTier: PremiumTier }
  | { type: 'UPDATE_BALANCE'; userId: string; newBalance: number }
  | { type: 'UPDATE_USER'; userId: string; updates: Partial<User> }
  | { type: 'ROLLBACK'; users: User[] };

interface UseUserActionsOptions {
  users: User[];
  dispatch: React.Dispatch<UsersDispatch>;
}

// Calculate ban expiry
function calculateBanExpiry(duration: BanDuration): string {
  const now = new Date();
  switch (duration) {
    case '24h':
      return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
    case '3d':
      return new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString();
    case '1w':
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
    default:
      return '';
  }
}

export function useUserActions({ users, dispatch }: UseUserActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<UsersDispatch>(dispatch);

  // Ban user
  const banUser = useCallback(
    async (userId: string, duration: BanDuration, reason: string): Promise<boolean> => {
      const user = users.find(u => u.id === userId);
      const now = new Date().toISOString();
      const expiresAt = duration === 'lifetime' ? undefined : calculateBanExpiry(duration);

      return run({
        optimistic: {
          type: 'BAN_USER',
          userId,
          banInfo: { isBanned: true, duration, reason, bannedAt: now, bannedBy: 'Admin', expiresAt },
        },
        rollback: { type: 'ROLLBACK', users: [...users] },
        toast: { title: 'User Banned', message: `${user?.username} banned for ${duration}` },
        errorToast: { title: 'Ban Failed', message: 'Failed to ban user' },
      });
    },
    [run, users]
  );

  // Unban user
  const unbanUser = useCallback(
    async (userId: string): Promise<boolean> => {
      const user = users.find(u => u.id === userId);
      return run({
        optimistic: { type: 'UNBAN_USER', userId },
        rollback: { type: 'ROLLBACK', users: [...users] },
        toast: { title: 'User Unbanned', message: `${user?.username} has been unbanned` },
        errorToast: { title: 'Unban Failed', message: 'Failed to unban user' },
        apiOptions: { delay: 800 },
      });
    },
    [run, users]
  );

  // Update premium status
  const updatePremium = useCallback(
    async (userId: string, action: 'grant' | 'remove', tier?: 'plus' | 'premium'): Promise<boolean> => {
      const newTier: PremiumTier = action === 'grant' && tier ? tier : 'none';
      return run({
        optimistic: { type: 'UPDATE_PREMIUM', userId, premiumTier: newTier },
        rollback: { type: 'ROLLBACK', users: [...users] },
        toast: {
          title: 'Premium Updated',
          message: action === 'remove' ? 'Premium removed' : `Upgraded to ${tier}`,
        },
        errorToast: { title: 'Premium Update Failed', message: 'Failed to update premium status' },
      });
    },
    [run, users]
  );

  // Adjust W-Coins balance
  const adjustWCoins = useCallback(
    async (userId: string, action: 'add' | 'remove', amount: number, note: string): Promise<boolean> => {
      const user = users.find(u => u.id === userId);
      if (!user) return false;

      const newBalance = action === 'add' ? user.balance + amount : user.balance - amount;
      return run({
        optimistic: { type: 'UPDATE_BALANCE', userId, newBalance },
        rollback: { type: 'ROLLBACK', users: [...users] },
        toast: {
          title: 'W-Coins Updated',
          message: action === 'add' ? `Added ${amount} W-Coins` : `Removed ${amount} W-Coins`,
        },
        errorToast: { title: 'W-Coins Update Failed', message: 'Failed to update W-Coins' },
      });
    },
    [run, users]
  );

  // Edit user details
  const editUser = useCallback(
    async (userId: string, updates: { displayName: string; epicId: string }): Promise<boolean> => {
      const user = users.find(u => u.id === userId);
      return run({
        optimistic: { type: 'UPDATE_USER', userId, updates },
        rollback: { type: 'ROLLBACK', users: [...users] },
        toast: { title: 'User Updated', message: `User ${user?.username} updated successfully` },
        errorToast: { title: 'User Update Failed', message: 'Failed to update user' },
        apiOptions: { delay: 800 },
      });
    },
    [run, users]
  );

  return {
    banUser,
    unbanUser,
    updatePremium,
    adjustWCoins,
    editUser,
    isSubmitting,
    error,
  };
}
