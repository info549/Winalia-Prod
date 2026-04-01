import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-border-color bg-surface p-12 text-center">
      <Icon className="w-16 h-16 text-text-color-muted mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-text-color mb-2">{title}</h3>
      <p className="text-text-color-secondary mb-6 max-w-md mx-auto">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors font-medium"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
