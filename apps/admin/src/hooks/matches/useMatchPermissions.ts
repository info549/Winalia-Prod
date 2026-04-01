/**
 * Hook for checking match action permissions based on user role
 */

import { useAuth } from '@/context/AuthContext';
import { StaffRole } from '@/types';

export interface MatchPermissions {
  canView: boolean;
  canChat: boolean;
  canAssignWinLoss: boolean;
  canCancel: boolean;
  canEdit: boolean;
  canDelete: boolean;
  role: StaffRole | undefined;
}

/**
 * Get match permissions for the current user
 */
export function useMatchPermissions(): MatchPermissions {
  const { user } = useAuth();

  if (!user) {
    return {
      canView: false,
      canChat: false,
      canAssignWinLoss: false,
      canCancel: false,
      canEdit: false,
      canDelete: false,
      role: undefined,
    };
  }

  const role = user.role;

  // Management: Full access
  if (role === 'management') {
    return {
      canView: true,
      canChat: true,
      canAssignWinLoss: true,
      canCancel: true,
      canEdit: true,
      canDelete: true,
      role,
    };
  }

  // Admin: Full access except delete
  if (role === 'admin') {
    return {
      canView: true,
      canChat: true,
      canAssignWinLoss: true,
      canCancel: true,
      canEdit: true,
      canDelete: false,
      role,
    };
  }

  // Moderator: View and chat only
  if (role === 'moderator') {
    return {
      canView: true,
      canChat: true,
      canAssignWinLoss: false,
      canCancel: false,
      canEdit: false,
      canDelete: false,
      role,
    };
  }

  // Journalist: No access
  return {
    canView: false,
    canChat: false,
    canAssignWinLoss: false,
    canCancel: false,
    canEdit: false,
    canDelete: false,
    role,
  };
}

/**
 * Get a human-readable message explaining why an action is restricted
 */
export function getMatchPermissionMessage(action: keyof Omit<MatchPermissions, 'role'>, role?: StaffRole): string {
  if (!role) return 'You must be logged in to perform this action.';

  const messages: Record<string, Record<StaffRole, string>> = {
    canAssignWinLoss: {
      management: '',
      admin: '',
      moderator: 'Only admins and management can assign match results. Please contact an admin for assistance.',
      journalist: 'You do not have access to match management.',
    },
    canCancel: {
      management: '',
      admin: '',
      moderator: 'Only admins and management can cancel matches. Please contact an admin for assistance.',
      journalist: 'You do not have access to match management.',
    },
    canEdit: {
      management: '',
      admin: '',
      moderator: 'Only admins and management can edit matches. Please contact an admin for assistance.',
      journalist: 'You do not have access to match management.',
    },
    canDelete: {
      management: '',
      admin: 'Only management can delete matches.',
      moderator: 'Only management can delete matches.',
      journalist: 'You do not have access to match management.',
    },
  };

  return messages[action]?.[role] || 'You do not have permission to perform this action.';
}