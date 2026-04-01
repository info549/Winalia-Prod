import { useState, useMemo, useReducer, useEffect } from 'react';
import { FILTER_ALL } from '@/config/features';
import type { TransactionStatus } from '@/types';

// Generic transaction state management
type TransactionAction<T> =
  | { type: 'UPDATE_STATUS'; transactionId: string; status: TransactionStatus; adminNote?: string; processedBy?: string; processedAt?: string }
  | { type: 'ROLLBACK'; transactions: T[] };

function createTransactionReducer<T extends { id: string; status: TransactionStatus }>() {
  return function transactionReducer(state: T[], action: TransactionAction<T>): T[] {
    switch (action.type) {
      case 'UPDATE_STATUS':
        return state.map(transaction =>
          transaction.id === action.transactionId
            ? { ...transaction, status: action.status, adminNote: action.adminNote, processedBy: action.processedBy, processedAt: action.processedAt } as T
            : transaction
        );
      case 'ROLLBACK':
        return action.transactions;
      default:
        return state;
    }
  };
}

interface UseTransactionsDataOptions<T> {
  initialData: T[];
  searchQuery?: string;
  statusFilter?: string;
  searchFields?: (keyof T)[];
}

export function useTransactionsData<T extends { id: string; status: TransactionStatus }>(
  options: UseTransactionsDataOptions<T>
) {
  const { initialData, searchQuery = '', statusFilter = FILTER_ALL, searchFields = [] } = options;
  
  const reducer = useMemo(() => createTransactionReducer<T>(), []);
  const [transactions, dispatch] = useReducer(reducer, initialData);
  const [selectedTransaction, setSelectedTransaction] = useState<T | null>(null);

  // Update selectedTransaction when transactions state changes
  useEffect(() => {
    if (selectedTransaction) {
      const updatedTransaction = transactions.find(t => t.id === selectedTransaction.id);
      if (updatedTransaction) {
        setSelectedTransaction(updatedTransaction);
      }
    }
  }, [transactions, selectedTransaction]);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      // Search filter
      const matchesSearch = searchFields.length === 0 || searchFields.some(field => {
        const value = transaction[field];
        return typeof value === 'string' && value.toLowerCase().includes(searchQuery.toLowerCase());
      });

      // Status filter
      const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, searchQuery, statusFilter, searchFields]);

  return {
    transactions,
    filteredTransactions,
    selectedTransaction,
    setSelectedTransaction,
    dispatch,
  };
}