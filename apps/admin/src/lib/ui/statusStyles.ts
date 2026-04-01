/**
 * Centralized Status/Pill Styling
 * Returns consistent class strings for light/dark themes
 */

// Common status types across the admin panel
export type StatusType =
  // User statuses
  | 'active'
  | 'suspended'
  | 'banned'
  // Transaction statuses
  | 'pending'
  | 'processing'
  | 'approved'
  | 'completed'
  | 'rejected'
  | 'cancelled'
  // KYC statuses
  | 'not_submitted'
  | 'verified'
  // Match statuses
  | 'waiting'
  | 'matched'
  | 'in_progress'
  | 'disputed'
  // Dispute statuses
  | 'open'
  | 'under_review'
  | 'resolved'
  | 'closed'
  // Ticket statuses
  | 'in_progress_ticket'
  // Premium tiers
  | 'none'
  | 'plus'
  | 'premium'
  // Generic statuses
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'default';

export type StatusVariant = 'solid' | 'soft' | 'outline';

interface StatusConfig {
  label: string;
  classes: string;
}

const statusConfigs: Record<StatusType, StatusConfig> = {
  // User statuses
  active: {
    label: 'Active',
    classes: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400',
  },
  suspended: {
    label: 'Suspended',
    classes: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400',
  },
  banned: {
    label: 'Banned',
    classes: 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-400',
  },

  // Transaction statuses
  pending: {
    label: 'Pending',
    classes: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400',
  },
  processing: {
    label: 'Processing',
    classes: 'bg-info-100 text-info-700 dark:bg-info-900/20 dark:text-info-400',
  },
  approved: {
    label: 'Approved',
    classes: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400',
  },
  completed: {
    label: 'Completed',
    classes: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400',
  },
  rejected: {
    label: 'Rejected',
    classes: 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-400',
  },
  cancelled: {
    label: 'Cancelled',
    classes: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },

  // KYC statuses
  not_submitted: {
    label: 'Not Submitted',
    classes: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },
  verified: {
    label: 'Verified',
    classes: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400',
  },

  // Match statuses
  waiting: {
    label: 'Waiting',
    classes: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },
  matched: {
    label: 'Matched',
    classes: 'bg-info-100 text-info-700 dark:bg-info-900/20 dark:text-info-400',
  },
  in_progress: {
    label: 'In Progress',
    classes: 'bg-info-100 text-info-700 dark:bg-info-900/20 dark:text-info-400',
  },
  disputed: {
    label: 'Disputed',
    classes: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400',
  },

  // Dispute statuses
  open: {
    label: 'Open',
    classes: 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-400',
  },
  under_review: {
    label: 'Under Review',
    classes: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400',
  },
  resolved: {
    label: 'Resolved',
    classes: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400',
  },
  closed: {
    label: 'Closed',
    classes: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },

  // Ticket statuses
  in_progress_ticket: {
    label: 'In Progress',
    classes: 'bg-info-100 text-info-700 dark:bg-info-900/20 dark:text-info-400',
  },

  // Premium tiers
  none: {
    label: 'None',
    classes: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },
  plus: {
    label: 'Plus',
    classes: 'bg-info-100 text-info-700 dark:bg-info-900/20 dark:text-info-400',
  },
  premium: {
    label: 'Premium',
    classes: 'bg-brand-100 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400',
  },

  // Generic statuses
  success: {
    label: 'Success',
    classes: 'bg-success-100 text-success-700 dark:bg-success-900/20 dark:text-success-400',
  },
  warning: {
    label: 'Warning',
    classes: 'bg-warning-100 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400',
  },
  error: {
    label: 'Error',
    classes: 'bg-error-100 text-error-700 dark:bg-error-900/20 dark:text-error-400',
  },
  info: {
    label: 'Info',
    classes: 'bg-info-100 text-info-700 dark:bg-info-900/20 dark:text-info-400',
  },
  default: {
    label: 'Default',
    classes: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },
};

/**
 * Get status badge classes for consistent styling across light/dark themes
 * @param status - Status type
 * @param variant - Badge variant (default: 'soft')
 * @returns Class string for the status badge
 */
export function getStatusClasses(
  status: StatusType,
  variant: StatusVariant = 'soft'
): string {
  const config = statusConfigs[status];
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';

  if (variant === 'soft') {
    return `${baseClasses} ${config.classes}`;
  }

  if (variant === 'outline') {
    // Extract color from config and create outline variant
    const colorMatch = config.classes.match(/text-(\w+)-(\d+)/);
    if (colorMatch) {
      const [, color, shade] = colorMatch;
      return `${baseClasses} border border-${color}-${shade} text-${color}-${shade} dark:border-${color}-400 dark:text-${color}-400`;
    }
  }

  if (variant === 'solid') {
    // Extract color and create solid variant
    const colorMatch = config.classes.match(/text-(\w+)-(\d+)/);
    if (colorMatch) {
      const [, color] = colorMatch;
      return `${baseClasses} bg-${color}-600 text-white dark:bg-${color}-500`;
    }
  }

  return `${baseClasses} ${config.classes}`;
}

/**
 * Get status label for display
 * @param status - Status type
 * @returns Human-readable label
 */
export function getStatusLabel(status: StatusType): string {
  return statusConfigs[status]?.label || status;
}

/**
 * Get all available statuses for a category
 */
export const statusCategories = {
  user: ['active', 'suspended', 'banned'] as StatusType[],
  transaction: ['pending', 'processing', 'approved', 'completed', 'rejected', 'cancelled'] as StatusType[],
  kyc: ['not_submitted', 'pending', 'approved', 'rejected'] as StatusType[],
  match: ['waiting', 'matched', 'in_progress', 'completed', 'disputed', 'cancelled'] as StatusType[],
  dispute: ['open', 'under_review', 'resolved', 'closed'] as StatusType[],
  ticket: ['open', 'in_progress_ticket', 'resolved', 'closed'] as StatusType[],
  premium: ['none', 'plus', 'premium'] as StatusType[],
};