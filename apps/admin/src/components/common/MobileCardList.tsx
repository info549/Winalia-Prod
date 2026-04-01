import React from 'react';

/**
 * MobileCardList — stacked card layout shown on small screens (< sm breakpoint).
 *
 * Use this alongside a scrollable `<table>` to give mobile users a readable,
 * touch-friendly alternative. The table is hidden on mobile (`hidden sm:block`)
 * and the card list is hidden on desktop (`sm:hidden`).
 *
 * Each card renders a primary row (avatar/name + status), a details grid of
 * key–value pairs, and an actions bar with ≥44px touch targets.
 */

export interface MobileCardField {
  label: string;
  value: React.ReactNode;
}

export interface MobileCardItem {
  /** Unique key for React list rendering */
  id: string;
  /** Primary content shown at the top of the card (e.g. user name + avatar) */
  primary: React.ReactNode;
  /** Optional status badge shown next to primary */
  badge?: React.ReactNode;
  /** Key–value pairs displayed in a 2-col grid */
  fields: MobileCardField[];
  /** Action buttons — rendered in a row with proper touch targets */
  actions: React.ReactNode;
}

interface MobileCardListProps {
  items: MobileCardItem[];
  /** Shown when items is empty */
  emptyState?: React.ReactNode;
  className?: string;
}

export function MobileCardList({ items, emptyState, className = '' }: MobileCardListProps) {
  if (items.length === 0 && emptyState) {
    return <div className={`sm:hidden ${className}`}>{emptyState}</div>;
  }

  return (
    <div className={`sm:hidden divide-y divide-gray-200 dark:divide-gray-800 ${className}`}>
      {items.map((item) => (
        <div key={item.id} className="p-4 space-y-3">
          {/* Primary row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">{item.primary}</div>
            {item.badge && <div className="flex-shrink-0">{item.badge}</div>}
          </div>

          {/* Fields grid */}
          {item.fields.length > 0 && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {item.fields.map((field, i) => (
                <div key={i}>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{field.label}</p>
                  <div className="text-sm font-medium text-gray-900 dark:text-white mt-0.5">
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Actions bar — 44px min touch targets */}
          <div className="flex items-center gap-2 pt-1">
            {item.actions}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Wrapper for action buttons inside MobileCardList.
 * Ensures ≥44px touch targets per WCAG 2.5.5.
 */
interface MobileActionButtonProps {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  variant?: 'default' | 'primary' | 'danger';
  children?: React.ReactNode;
}

export function MobileActionButton({
  onClick,
  icon,
  label,
  variant = 'default',
  children,
}: MobileActionButtonProps) {
  const variantClasses = {
    default: 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800',
    primary: 'text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20',
    danger: 'text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-900/20',
  };

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${variantClasses[variant]}`}
      aria-label={label}
    >
      {icon}
      {children && <span>{children}</span>}
    </button>
  );
}
