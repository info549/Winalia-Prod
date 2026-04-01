import { useState, useCallback } from 'react';
import type { User, BanDuration } from '@/types';

type ModalState = {
  userDetail: boolean;
  edit: boolean;
  wCoins: boolean;
  wCoinsAction: 'add' | 'remove';
  ban: boolean;
  premium: boolean;
  premiumAction: 'grant' | 'remove';
};

interface UseUserModalsOptions {
  selectedUser: User | null;
  setSelectedUser: (user: User | null) => void;
  banUser: (userId: string, duration: BanDuration, reason: string) => Promise<boolean>;
  unbanUser: (userId: string) => Promise<boolean>;
  updatePremium: (userId: string, action: 'grant' | 'remove', tier?: 'plus' | 'premium') => Promise<boolean>;
  adjustWCoins: (userId: string, action: 'add' | 'remove', amount: number, note: string) => Promise<boolean>;
  editUser: (userId: string, updates: { displayName: string; epicId: string }) => Promise<boolean>;
}

export function useUserModals({
  selectedUser,
  setSelectedUser,
  banUser,
  unbanUser,
  updatePremium,
  adjustWCoins,
  editUser,
}: UseUserModalsOptions) {
  const [modals, setModals] = useState<ModalState>({
    userDetail: false,
    edit: false,
    wCoins: false,
    wCoinsAction: 'add',
    ban: false,
    premium: false,
    premiumAction: 'grant',
  });

  // Helper to update modal state
  const openModal = useCallback((key: keyof ModalState, value: any = true) => {
    setModals((prev) => ({ ...prev, [key]: value }));
  }, []);

  const closeModal = useCallback((key: keyof ModalState) => {
    setModals((prev) => ({ ...prev, [key]: false }));
  }, []);

  // View user handler
  const handleViewUser = useCallback((user: User) => {
    setSelectedUser(user);
    openModal('userDetail');
  }, [setSelectedUser, openModal]);

  // Close user detail
  const handleCloseUserDetail = useCallback(() => {
    closeModal('userDetail');
    setSelectedUser(null);
  }, [closeModal, setSelectedUser]);

  // Edit user
  const handleEdit = useCallback(() => {
    closeModal('userDetail');
    openModal('edit');
  }, [closeModal, openModal]);

  // W-Coins actions
  const handleAddWCoins = useCallback(() => {
    closeModal('userDetail');
    openModal('wCoinsAction', 'add');
    openModal('wCoins');
  }, [closeModal, openModal]);

  const handleRemoveWCoins = useCallback(() => {
    closeModal('userDetail');
    openModal('wCoinsAction', 'remove');
    openModal('wCoins');
  }, [closeModal, openModal]);

  // Ban actions
  const handleBan = useCallback(() => {
    closeModal('userDetail');
    openModal('ban');
  }, [closeModal, openModal]);

  const handleUnban = useCallback(async () => {
    if (!selectedUser) return;
    if (!confirm('Are you sure you want to unban this user?')) return;
    
    const success = await unbanUser(selectedUser.id);
    if (success) {
      handleCloseUserDetail();
    }
  }, [selectedUser, unbanUser, handleCloseUserDetail]);

  // Premium actions
  const handleGrantPremium = useCallback(() => {
    closeModal('userDetail');
    openModal('premiumAction', 'grant');
    openModal('premium');
  }, [closeModal, openModal]);

  const handleRemovePremium = useCallback(() => {
    closeModal('userDetail');
    openModal('premiumAction', 'remove');
    openModal('premium');
  }, [closeModal, openModal]);

  // Submit handlers
  const handleBanSubmit = useCallback(async (duration: BanDuration, reason: string) => {
    if (!selectedUser) return false;
    const success = await banUser(selectedUser.id, duration, reason);
    if (success) {
      closeModal('ban');
    }
    return success;
  }, [selectedUser, banUser, closeModal]);

  const handleWCoinsSubmit = useCallback(async (action: 'add' | 'remove', amount: number, note: string) => {
    if (!selectedUser) return false;
    const success = await adjustWCoins(selectedUser.id, action, amount, note);
    if (success) {
      closeModal('wCoins');
    }
    return success;
  }, [selectedUser, adjustWCoins, closeModal]);

  const handleEditSubmit = useCallback(async (updates: { displayName: string; epicId: string }) => {
    if (!selectedUser) return false;
    const success = await editUser(selectedUser.id, updates);
    if (success) {
      closeModal('edit');
    }
    return success;
  }, [selectedUser, editUser, closeModal]);

  const handlePremiumSubmit = useCallback(async (action: 'grant' | 'remove', tier?: 'plus' | 'premium') => {
    if (!selectedUser) return false;
    const success = await updatePremium(selectedUser.id, action, tier);
    if (success) {
      closeModal('premium');
    }
    return success;
  }, [selectedUser, updatePremium, closeModal]);

  return {
    modals,
    handlers: {
      handleViewUser,
      handleCloseUserDetail,
      handleEdit,
      handleAddWCoins,
      handleRemoveWCoins,
      handleBan,
      handleUnban,
      handleGrantPremium,
      handleRemovePremium,
      handleBanSubmit,
      handleWCoinsSubmit,
      handleEditSubmit,
      handlePremiumSubmit,
      closeModal,
    },
  };
}