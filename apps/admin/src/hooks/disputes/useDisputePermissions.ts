/**
 * Hook for checking dispute action permissions based on user role
 */

import { useAuth } from '@/context/AuthContext';
import { StaffRole } from '@/types';

export interface DisputePermissions {
  canView: boolean;
  canComment: boolean;
  canResolve: boolean;
  canReassign: boolean;
  canDelete: boolean;
  canViewAll: boolean;
  role: StaffRole | undefined;
}

/**
 * Get dispute permissions for the current user
 */
export function useDisputePermissions(): DisputePermissions {
  const { user } = useAuth();

  if (!user) {
    return {
      canView: false,
      canComment: false,
      canResolve: false,
      canReassign: false,
      canDelete: false,
      canViewAll: false,
      role: undefined,
    };
  }

  const role = user.role;

  // Management: Full access
  if (role === 'management') {
    return {
      canView: true,
      canComment: true,
      canResolve: true,
      canReassign: true,
      canDelete: true,
      canViewAll: true,
      role,
    };
  }

  // Admin: Full access except delete
  if (role === 'admin') {
    return {
      canView: true,
      canComment: true,
      canResolve: true,
      canReassign: true,
      canDelete: false,
      canViewAll: true,
      role,
    };
  }

  // Moderator: View, comment, suggest resolution
  if (role === 'moderator') {
    return {
      canView: true,
      canComment: true,
      canResolve: false, // Can suggest but not finalize
      canReassign: false,
      canDelete: false,
      canViewAll: true,
      role,
    };
  }

  // Journalist: No access
  return {
    canView: false,
    canComment: false,
    canResolve: false,
    canReassign: false,
    canDelete: false,
    canViewAll: false,
    role,
  };
}

/**
 * Get a human-readable message explaining why an action is restricted
 */
export function getDisputePermissionMessage(action: keyof Omit<DisputePermissions, 'role'>, role?: StaffRole): string {
  if (!role) return 'You must be logged in to perform this action.';

  const messages: Record<string, Record<StaffRole, string>> = {
    canResolve: {
      management: '',
      admin: '',
      moderator: 'Only admins and management can finalize dispute resolutions. You can add comments with your recommendations.',
      journalist: 'You do not have access to dispute management.',
    },
    canReassign: {
      management: '',
      admin: '',
      moderator: 'Only admins and management can reassign disputes. Please contact an admin for assistance.',
      journalist: 'You do not have access to dispute management.',
    },
    canDelete: {
      management: '',
      admin: 'Only management can delete disputes.',
      moderator: 'Only management can delete disputes.',
      journalist: 'You do not have access to dispute management.',
    },
  };

  return messages[action]?.[role] || 'You do not have permission to perform this action.';
}