'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

import { useAccessibleVariants } from '@/constants/(app)/animations';

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Optional description text id for aria-describedby */
  descriptionId?: string;
  /** ARIA role for the dialog; defaults to a standard dialog. */
  roleType?: 'dialog' | 'alertdialog';
};

export default function Modal({ open, onClose, title, children, descriptionId, roleType = 'dialog' }: ModalProps) {
  const variants = useAccessibleVariants();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const titleId = 'modal-title';

  useEffect(() => {
    if (open) {
      previouslyFocusedElementRef.current = document.activeElement as HTMLElement | null;

      // Move focus into the dialog on open
      queueMicrotask(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusable = dialog.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        (focusable ?? dialog).focus();
      });
    } else if (!open && previouslyFocusedElementRef.current) {
      previouslyFocusedElementRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || typeof window === 'undefined' || typeof window.visualViewport === 'undefined') {
      setKeyboardOffset(0);
      return;
    }

    const viewport = window.visualViewport;
    if (!viewport) {
      setKeyboardOffset(0);
      return;
    }

    const handleViewportChange = () => {
      const offset = Math.max(0, window.innerHeight - viewport.height);
      setKeyboardOffset(offset);
    };

    handleViewportChange();
    viewport.addEventListener('resize', handleViewportChange);
    viewport.addEventListener('scroll', handleViewportChange);

    return () => {
      viewport.removeEventListener('resize', handleViewportChange);
      viewport.removeEventListener('scroll', handleViewportChange);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !dialogRef.current) return;

    const dialogNode = dialogRef.current;
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || typeof target.scrollIntoView !== 'function') return;

      try {
        target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      } catch {
        // ignore scroll errors
      }
    };

    dialogNode.addEventListener('focusin', handleFocusIn);
    return () => dialogNode.removeEventListener('focusin', handleFocusIn);
  }, [open]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !dialogRef.current) return;

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.hasAttribute('disabled'));

    if (focusable.length === 0) {
      event.preventDefault();
      dialogRef.current.focus();
      return;
    }

    const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
    const lastIndex = focusable.length - 1;

    if (event.shiftKey) {
      if (currentIndex <= 0) {
        focusable[lastIndex].focus();
        event.preventDefault();
      }
    } else {
      if (currentIndex === lastIndex) {
        focusable[0].focus();
        event.preventDefault();
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/25 backdrop-blur-sm p-3 sm:items-center sm:p-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden={false}
          onClick={handleBackdropClick}
          style={{ paddingBottom: keyboardOffset ? keyboardOffset + 8 : undefined }}
        >
          <motion.div
            ref={dialogRef}
            role={roleType}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto rounded-t-3xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)] text-left text-gray-900 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:via-[#0a0f1f] dark:to-[#050814] dark:text-white dark:shadow-[0_18px_45px_rgba(5,7,25,0.7)] outline-none sm:h-auto sm:rounded-3xl sm:p-6 sm:pb-6"
            variants={variants.fadeInUp(10)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onKeyDown={handleKeyDown}
            tabIndex={-1}
          >
            <header className="mb-3 flex items-start justify-between gap-3 sm:mb-4">
              <h2 id={titleId} className="text-base font-semibold text-gray-900 dark:text-white sm:text-lg">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-gray-700 dark:bg-white/10 dark:text-white/60 dark:hover:bg-white/15 dark:hover:text-white"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
