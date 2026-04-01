import { useState, useCallback } from 'react';
import type { UserWallet } from '@/types';

type ModalState = {
  walletHistory: boolean;
  adjustBalance: boolean;
  adjustAction: 'add' | 'remove';
};

interface UseWalletModalsOptions {
  selectedWallet: UserWallet | null;
  setSelectedWallet: (wallet: UserWallet | null) => void;
  adjustBalance: (userId: string, action: 'add' | 'remove', amount: number, note: string) => Promise<boolean>;
}

export function useWalletModals({
  selectedWallet,
  setSelectedWallet,
  adjustBalance,
}: UseWalletModalsOptions) {
  const [modals, setModals] = useState<ModalState>({
    walletHistory: false,
    adjustBalance: false,
    adjustAction: 'add',
  });

  // Helper to update modal state
  const openModal = useCallback((key: keyof ModalState, value: any = true) => {
    setModals((prev) => ({ ...prev, [key]: value }));
  }, []);

  const closeModal = useCallback((key: keyof ModalState) => {
    setModals((prev) => ({ ...prev, [key]: false }));
  }, []);

  // View wallet history
  const handleViewWallet = useCallback((wallet: UserWallet) => {
    setSelectedWallet(wallet);
    openModal('walletHistory');
  }, [setSelectedWallet, openModal]);

  // Close wallet history
  const handleCloseWalletHistory = useCallback(() => {
    closeModal('walletHistory');
    setSelectedWallet(null);
  }, [closeModal, setSelectedWallet]);

  // Add balance from table
  const handleAddBalanceFromTable = useCallback((wallet: UserWallet) => {
    setSelectedWallet(wallet);
    openModal('adjustAction', 'add');
    openModal('adjustBalance');
  }, [setSelectedWallet, openModal]);

  // Remove balance from table
  const handleRemoveBalanceFromTable = useCallback((wallet: UserWallet) => {
    setSelectedWallet(wallet);
    openModal('adjustAction', 'remove');
    openModal('adjustBalance');
  }, [setSelectedWallet, openModal]);

  // Add balance from history modal
  const handleAddBalanceFromHistory = useCallback(() => {
    closeModal('walletHistory');
    openModal('adjustAction', 'add');
    openModal('adjustBalance');
  }, [closeModal, openModal]);

  // Remove balance from history modal
  const handleRemoveBalanceFromHistory = useCallback(() => {
    closeModal('walletHistory');
    openModal('adjustAction', 'remove');
    openModal('adjustBalance');
  }, [closeModal, openModal]);

  // Submit balance adjustment
  const handleAdjustSubmit = useCallback(async (action: 'add' | 'remove', amount: number, note: string) => {
    if (!selectedWallet) return false;
    const success = await adjustBalance(selectedWallet.userId, action, amount, note);
    if (success) {
      closeModal('adjustBalance');
    }
    return success;
  }, [selectedWallet, adjustBalance, closeModal]);

  return {
    modals,
    handlers: {
      handleViewWallet,
      handleCloseWalletHistory,
      handleAddBalanceFromTable,
      handleRemoveBalanceFromTable,
      handleAddBalanceFromHistory,
      handleRemoveBalanceFromHistory,
      handleAdjustSubmit,
      closeModal,
    },
  };
}