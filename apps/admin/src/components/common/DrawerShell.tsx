import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useModalFocusTrap } from '@/hooks/ui/useModalFocusTrap';
import { useEscapeKey } from '@/hooks/ui/useEscapeKey';

interface DrawerShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /** Which edge the drawer slides from */
  side?: 'left' | 'right';
  /** Optional footer (e.g. Apply / Reset buttons) */
  footer?: React.ReactNode;
}

/**
 * DrawerShell — a slide-in panel for filters and secondary content on mobile.
 *
 * On mobile (< sm): slides in from the chosen edge, full height.
 * On desktop (≥ sm): behaves as a narrower side panel (max-w-sm).
 *
 * Usage:
 * ```tsx
 * <DrawerShell isOpen={open} onClose={() => setOpen(false)} title="Filters">
 *   <FilterControls ... />
 * </DrawerShell>
 * ```
 */
export function DrawerShell({
  isOpen,
  onClose,
  title,
  children,
  side = 'right',
  footer,
}: DrawerShellProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(drawerRef, isOpen);
  useEscapeKey(isOpen, onClose);

  const sideClasses = {
    right: {
      container: 'justify-end',
      panel: isOpen
        ? 'translate-x-0'
        : 'translate-x-full',
      origin: 'right-0',
    },
    left: {
      container: 'justify-start',
      panel: isOpen
        ? 'translate-x-0'
        : '-translate-x-full',
      origin: 'left-0',
    },
  };

  const s = sideClasses[side];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[9998] bg-overlay/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        className={`fixed inset-y-0 ${s.origin} z-[9999] w-full sm:max-w-sm bg-surface border-l border-border-color shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${s.panel}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 sm:px-5 border-b border-border-color flex-shrink-0">
          <h2 className="text-base sm:text-lg font-semibold text-text-color">{title}</h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color-secondary hover:bg-surface-hover transition-colors"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="flex flex-col sm:flex-row gap-2 px-4 py-3 sm:px-5 border-t border-border-color flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </>
  );
}
