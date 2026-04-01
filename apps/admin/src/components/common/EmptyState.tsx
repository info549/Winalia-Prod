import React from 'react';
import { LucideIcon } from 'lucide-react';

export { StatusBadge } from './StatusBadge';

interface EmptyStateProps {
  illustration: LucideIcon;
  label: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  illustration: Icon,
  label,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="rounded-full bg-surface-alt p-6 mb-4">
        <Icon className="w-8 h-8 text-text-color-muted" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-text-color">{label}</h3>
      <p className="mb-4 text-sm text-text-color-secondary">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
