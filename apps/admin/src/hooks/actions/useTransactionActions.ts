import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { TransactionStatus } from '@/types';

type TransactionType = 'deposit' | 'withdrawal';

// ── Typed action map ──────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface UseTransactionActionsOptions<T> {
  type: TransactionType;
  transactions: T[];
  dispatch: React.Dispatch<any>;
  /** Build a ROLLBACK action from the current snapshot. */
  buildRollback: (snapshot: T[]) => any;
}

export function useTransactionActions<T extends { id: string; status: TransactionStatus }>(
  options: UseTransactionActionsOptions<T>
) {
  const { type, transactions, dispatch, buildRollback } = options;
  const { run, isSubmitting, error } = useOptimisticAction(dispatch);

  const label = type === 'deposit' ? 'Deposit' : 'Withdrawal';

  // Approve transaction
  const approveTransaction = useCallback(
    async (transactionId: string, adminNote?: string): Promise<boolean> => {
      const now = new Date().toISOString();
      return run({
        optimistic: {
          type: 'UPDATE_STATUS',
          transactionId,
          status: 'approved' as TransactionStatus,
          adminNote: adminNote || 'Approved',
          processedBy: 'Admin',
          processedAt: now,
        },
        rollback: buildRollback([...transactions]),
        toast: { title: `${label} Approved`, message: 'Transaction has been approved successfully' },
        errorToast: { title: 'Approval Failed', message: `Failed to approve ${type}` },
      });
    },
    [run, transactions, buildRollback, label, type]
  );

  // Reject transaction
  const rejectTransaction = useCallback(
    async (transactionId: string, adminNote: string): Promise<boolean> => {
      const now = new Date().toISOString();
      return run({
        optimistic: {
          type: 'UPDATE_STATUS',
          transactionId,
          status: 'rejected' as TransactionStatus,
          adminNote,
          processedBy: 'Admin',
          processedAt: now,
        },
        rollback: buildRollback([...transactions]),
        toast: { title: `${label} Rejected`, message: 'Transaction has been rejected' },
        errorToast: { title: 'Rejection Failed', message: `Failed to reject ${type}` },
      });
    },
    [run, transactions, buildRollback, label, type]
  );

  return {
    approveTransaction,
    rejectTransaction,
    isSubmitting,
    error,
  };
}
