import React, { useRef, useId } from 'react';
import { X } from 'lucide-react';
import { useModalFocusTrap } from '@/hooks/ui/useModalFocusTrap';
import { useEscapeKey } from '@/hooks/ui/useEscapeKey';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  footer?: React.ReactNode;
  /** When true, body and footer are replaced with animated skeleton placeholders */
  loading?: boolean;
  /** Number of skeleton detail rows when loading (default 4) */
  loadingRows?: number;
}

export function ModalShell({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = 'md',
  footer,
  loading = false,
  loadingRows = 4,
}: ModalShellProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();

  useModalFocusTrap(modalRef, isOpen);
  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'sm:max-w-md',
    md: 'sm:max-w-2xl',
    lg: 'sm:max-w-4xl',
    xl: 'sm:max-w-6xl',
    full: 'sm:max-w-[95vw]',
  };

  return (
    <div className="fixed inset-0 z-[999999] overflow-y-auto">
      <div className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-overlay/50 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal */}
        <div
          ref={modalRef}
          className={`relative w-full w-[calc(100%-2rem)] mx-auto ${sizeClasses[size]} rounded-t-2xl sm:rounded-2xl bg-surface shadow-2xl border border-border-color max-h-[90vh] sm:max-h-[85vh] flex flex-col`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descId : undefined}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-4 py-4 sm:p-5 lg:p-6 border-b border-border-color flex-shrink-0">
            <div className="flex-1 min-w-0 pr-2">
              <h2
                id={titleId}
                className="text-base sm:text-lg lg:text-xl font-semibold text-text-color truncate"
              >
                {title}
              </h2>
              {description && (
                <p
                  id={descId}
                  className="mt-1 text-sm text-text-color-secondary line-clamp-2"
                >
                  {description}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color-secondary hover:bg-surface-hover transition-colors flex-shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="px-4 py-4 sm:p-5 lg:p-6 overflow-y-auto flex-1">
            {loading ? (
              <div className="animate-pulse space-y-5">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-3 w-1/4 rounded bg-gray-100 dark:bg-gray-800" />
                  </div>
                </div>
                <div className="space-y-4">
                  {Array.from({ length: loadingRows }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="h-3 w-24 rounded bg-gray-100 dark:bg-gray-800" />
                      <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
                    </div>
                  ))}
                </div>
                <div className="h-20 w-full rounded-lg bg-gray-100 dark:bg-gray-800" />
              </div>
            ) : (
              children
            )}
          </div>

          {/* Footer — wraps on narrow screens */}
          {loading ? (
            <div className="flex items-center justify-end gap-3 px-4 py-3 sm:p-5 lg:p-6 border-t border-border-color flex-shrink-0 animate-pulse">
              <div className="h-9 w-20 rounded-lg bg-gray-200 dark:bg-gray-700" />
              <div className="h-9 w-24 rounded-lg bg-gray-300 dark:bg-gray-600" />
            </div>
          ) : (
            footer && (
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-3 px-4 py-3 sm:p-5 lg:p-6 border-t border-border-color flex-shrink-0">
                {footer}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
