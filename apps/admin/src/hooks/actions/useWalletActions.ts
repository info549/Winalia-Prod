import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { UserWallet, WalletTransaction } from '@/types';

// ── Typed action map ──────────────────────────────────────────────────
type WalletsDispatch =
  | { type: 'ADJUST_BALANCE'; userId: string; amount: number; action: 'add' | 'remove'; transaction: WalletTransaction }
  | { type: 'ROLLBACK'; wallets: UserWallet[] };

interface UseWalletActionsOptions {
  wallets: UserWallet[];
  dispatch: React.Dispatch<WalletsDispatch>;
}

export function useWalletActions({ wallets, dispatch }: UseWalletActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<WalletsDispatch>(dispatch);

  // Adjust wallet balance
  const adjustBalance = useCallback(
    async (userId: string, action: 'add' | 'remove', amount: number, note: string): Promise<boolean> => {
      const wallet = wallets.find(w => w.userId === userId);
      if (!wallet) return false;

      const now = new Date().toISOString();
      const transaction: WalletTransaction = {
        id: `tx_${Date.now()}`,
        type: action,
        amount,
        note,
        adminId: 'admin_current',
        adminName: 'Admin',
        createdAt: now,
      };

      return run({
        optimistic: { type: 'ADJUST_BALANCE', userId, amount, action, transaction },
        rollback: { type: 'ROLLBACK', wallets: [...wallets] },
        toast: {
          title: 'Balance Updated',
          message: `${amount.toFixed(2)} W-Coins ${action === 'add' ? 'added to' : 'removed from'} ${wallet.username}`,
        },
        errorToast: { title: 'Update Failed', message: 'Failed to adjust wallet balance' },
      });
    },
    [run, wallets]
  );

  return {
    adjustBalance,
    isSubmitting,
    error,
  };
}
