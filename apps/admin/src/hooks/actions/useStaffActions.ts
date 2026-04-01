import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';
import type { StaffMember, StaffRole } from '@/types';

// ── Typed action map ──────────────────────────────────────────────────
type StaffDispatch =
  | { type: 'ADD_STAFF'; staff: StaffMember }
  | { type: 'UPDATE_STAFF'; staffId: string; updates: Partial<StaffMember> }
  | { type: 'REMOVE_STAFF'; staffId: string }
  | { type: 'ROLLBACK'; staff: StaffMember[] };

interface UseStaffActionsOptions {
  staff: StaffMember[];
  dispatch: React.Dispatch<StaffDispatch>;
}

export function useStaffActions({ staff, dispatch }: UseStaffActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<StaffDispatch>(dispatch);
  const { addToast } = useToast();

  // Add staff member
  const addStaff = useCallback(
    async (data: { name: string; email: string; role: StaffRole }): Promise<boolean> => {
      if (!data.name.trim()) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Name is required' });
        return false;
      }
      if (!data.email.trim()) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Email is required' });
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Please enter a valid email address' });
        return false;
      }

      const now = new Date().toISOString();
      const newStaff: StaffMember = {
        id: `staff_${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.role,
        createdAt: now,
        createdBy: 'Admin',
      };

      return run({
        optimistic: { type: 'ADD_STAFF', staff: newStaff },
        rollback: { type: 'ROLLBACK', staff: [...staff] },
        toast: { title: 'Staff Added', message: `${data.name} added to staff team` },
        errorToast: { title: 'Add Failed', message: 'Failed to add staff member' },
      });
    },
    [run, staff, addToast]
  );

  // Update staff member
  const updateStaff = useCallback(
    async (staffId: string, data: { name: string; email: string; role: StaffRole }): Promise<boolean> => {
      return run({
        optimistic: { type: 'UPDATE_STAFF', staffId, updates: { name: data.name, email: data.email, role: data.role } },
        rollback: { type: 'ROLLBACK', staff: [...staff] },
        toast: { title: 'Staff Updated', message: `${data.name} updated successfully` },
        errorToast: { title: 'Update Failed', message: 'Failed to update staff member' },
        apiOptions: { delay: 800 },
      });
    },
    [run, staff]
  );

  // Remove staff member
  const removeStaff = useCallback(
    async (staffId: string): Promise<boolean> => {
      const staffMember = staff.find(s => s.id === staffId);
      if (!staffMember) return false;

      if (!confirm(`Are you sure you want to remove ${staffMember.name} from the staff team?`)) {
        return false;
      }

      return run({
        optimistic: { type: 'REMOVE_STAFF', staffId },
        rollback: { type: 'ROLLBACK', staff: [...staff] },
        toast: { title: 'Staff Removed', message: `${staffMember.name} removed from staff team` },
        errorToast: { title: 'Remove Failed', message: 'Failed to remove staff member' },
        apiOptions: { delay: 800 },
      });
    },
    [run, staff]
  );

  return {
    addStaff,
    updateStaff,
    removeStaff,
    isSubmitting,
    error,
  };
}
