'use client';

import React, { useState } from 'react';
import { AlertTriangle, X, RefreshCw } from 'lucide-react';

interface ErrorBannerProps {
  /** Error message to display */
  message: string;
  /** Optional title (defaults to "Something went wrong") */
  title?: string;
  /** Called when the user clicks "Retry" — omit to hide the retry button */
  onRetry?: () => void;
  /** Called when the user dismisses the banner — omit to hide the close button */
  onDismiss?: () => void;
  /** Visual variant */
  variant?: 'error' | 'warning';
  /** Additional CSS classes */
  className?: string;
}

export function ErrorBanner({
  message,
  title = 'Something went wrong',
  onRetry,
  onDismiss,
  variant = 'error',
  className = '',
}: ErrorBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const colors =
    variant === 'error'
      ? 'border-error-300 bg-error-50 text-error-800 dark:border-error-700 dark:bg-error-950/40 dark:text-error-200'
      : 'border-warning-300 bg-warning-50 text-warning-800 dark:border-warning-700 dark:bg-warning-950/40 dark:text-warning-200';

  const iconColor =
    variant === 'error'
      ? 'text-error-500 dark:text-error-400'
      : 'text-warning-500 dark:text-warning-400';

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-xl border p-4 ${colors} ${className}`}
    >
      <AlertTriangle className={`w-5 h-5 mt-0.5 shrink-0 ${iconColor}`} />

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-sm mt-0.5 opacity-90">{message}</p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors
              bg-white/60 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20"
            aria-label="Retry"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        )}
        {onDismiss !== undefined ? (
          <button
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="rounded-lg p-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setDismissed(true)}
            className="rounded-lg p-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
