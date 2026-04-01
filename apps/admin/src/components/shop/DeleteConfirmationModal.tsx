'use client';

import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  itemName: string;
  itemType: string;
  warningMessage?: string;
  isSubmitting: boolean;
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  itemType,
  warningMessage,
  isSubmitting,
}: DeleteConfirmationModalProps) {
  const handleConfirm = async () => {
    await onConfirm();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Deletion"
      size="md"
      footer={
        <div className="flex items-center justify-end gap-3 w-full">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isSubmitting}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-error-600 text-white hover:bg-error-700 disabled:opacity-50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            {isSubmitting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Warning Icon */}
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-error-100 dark:bg-error-900/30 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-error-600" />
          </div>
        </div>

        {/* Message */}
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-text-color">
            Delete {itemType}?
          </h3>
          <p className="text-sm text-text-color-secondary">
            Are you sure you want to delete <strong className="text-text-color">{itemName}</strong>?
          </p>
          <p className="text-sm text-error-600 font-medium">
            This action cannot be undone.
          </p>
        </div>

        {/* Warning Message */}
        {warningMessage && (
          <div className="rounded-lg border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-orange-900 dark:text-orange-100 font-medium mb-1">
                  Warning
                </p>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  {warningMessage}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Consequences */}
        <div className="rounded-lg border border-border-color bg-surface-hover p-4">
          <h4 className="text-sm font-semibold text-text-color mb-2">
            What will happen:
          </h4>
          <ul className="space-y-1.5 text-sm text-text-color-secondary">
            <li className="flex items-start gap-2">
              <span className="text-error-500 mt-0.5">•</span>
              <span>The {itemType.toLowerCase()} will be permanently removed from the shop</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-error-500 mt-0.5">•</span>
              <span>Users will no longer be able to purchase this item</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-error-500 mt-0.5">•</span>
              <span>Sales history and statistics will be preserved</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-error-500 mt-0.5">•</span>
              <span>Existing user ownerships will remain intact</span>
            </li>
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}
