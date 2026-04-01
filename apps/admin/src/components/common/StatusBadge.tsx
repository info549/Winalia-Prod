import React from 'react';
import { getStatusClasses, getStatusLabel, type StatusType, type StatusVariant } from '@/lib/ui/statusStyles';
import { VisuallyHidden } from '@/components/VisuallyHidden';

interface StatusBadgeProps {
  status: StatusType;
  variant?: StatusVariant;
  label?: string;
  showLabel?: boolean;
  className?: string;
}

/**
 * StatusBadge - Consistent status pill component
 * Uses centralized styling from lib/ui/statusStyles
 */
export function StatusBadge({
  status,
  variant = 'soft',
  label,
  showLabel = true,
  className = '',
}: StatusBadgeProps) {
  const displayLabel = label || getStatusLabel(status);
  const classes = getStatusClasses(status, variant);

  return (
    <span className={`${classes} ${className}`}>
      {showLabel ? (
        displayLabel
      ) : (
        <>
          <VisuallyHidden>{displayLabel}</VisuallyHidden>
          <span className="w-2 h-2 rounded-full bg-current" aria-hidden="true" />
        </>
      )}
    </span>
  );
}
