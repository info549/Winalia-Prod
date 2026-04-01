import { useCallback } from 'react';
import { useFireAndForgetAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
}

interface SecurityData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export function useSettingsActions() {
  const { run, isSubmitting, error } = useFireAndForgetAction();
  const { addToast } = useToast();

  const updateProfile = useCallback(
    async (data: ProfileData): Promise<boolean> => {
      if (!data.firstName.trim() || !data.lastName.trim() || !data.email.trim()) {
        addToast({ type: 'error', title: 'Validation Error', message: 'All fields are required' });
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Please enter a valid email address' });
        return false;
      }

      return run({
        toast: { title: 'Profile Updated', message: 'Your profile has been updated successfully' },
        errorToast: { title: 'Update Failed', message: 'Failed to update profile' },
      });
    },
    [run, addToast]
  );

  const updatePassword = useCallback(
    async (data: SecurityData): Promise<boolean> => {
      if (!data.currentPassword || !data.newPassword || !data.confirmPassword) {
        addToast({ type: 'error', title: 'Validation Error', message: 'All password fields are required' });
        return false;
      }
      if (data.newPassword.length < 8) {
        addToast({ type: 'error', title: 'Validation Error', message: 'New password must be at least 8 characters' });
        return false;
      }
      if (data.newPassword !== data.confirmPassword) {
        addToast({ type: 'error', title: 'Validation Error', message: 'New passwords do not match' });
        return false;
      }

      return run({
        toast: { title: 'Password Updated', message: 'Your password has been changed successfully' },
        errorToast: { title: 'Update Failed', message: 'Failed to update password' },
      });
    },
    [run, addToast]
  );

  return {
    updateProfile,
    updatePassword,
    isSubmitting,
    error,
  };
}
