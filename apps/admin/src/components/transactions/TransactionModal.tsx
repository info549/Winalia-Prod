"use client";

import React, { useState, useRef } from 'react';
import { X, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { transactionRejectSchema, parseForm, FieldError } from '@/lib/validation';
import { getStatusColor } from '@/lib/utils';

export interface TransactionModalConfig {
  title: string;
  statusLabel: string;
  approveButtonText?: string;
  rejectButtonText?: string;
  noteLabel?: string;
  notePlaceholder?: string;
}

interface TransactionModalProps<T> {
  transaction: T;
  config: TransactionModalConfig;
  onClose: () => void;
  onApprove: (note: string) => Promise<void>;
  onReject: (note: string) => Promise<void>;
  isSubmitting: boolean;
  renderDetails: (transaction: T) => React.ReactNode;
  renderExtraContent?: (transaction: T) => React.ReactNode;
}

export function TransactionModal<T extends { status: string }>({
  transaction,
  config,
  onClose,
  onApprove,
  onReject,
  isSubmitting,
  renderDetails,
  renderExtraContent,
}: TransactionModalProps<T>) {
  const [adminNote, setAdminNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleApprove = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setErrors({});
    await onApprove(adminNote);
    setAdminNote('');
  };

  const handleReject = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const result = parseForm(transactionRejectSchema, { adminNote });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    await onReject(result.data.adminNote);
    setAdminNote('');
  };

  const isPending = transaction.status === 'pending' || transaction.status === 'processing';

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="transaction-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-2xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="transaction-modal-title" className="text-xl font-bold text-gray-900 dark:text-white">
            {config.title}
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close transaction details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">{config.statusLabel}:</span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
              {transaction.status}
            </span>
          </div>

          {/* Transaction Details */}
          {renderDetails(transaction)}

          {/* Extra Content (e.g., Fee Breakdown) */}
          {renderExtraContent && renderExtraContent(transaction)}

          {/* Admin Note Input (only for pending transactions) */}
          {isPending && (
            <div>
              <label
                htmlFor="adminNote"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                {config.noteLabel || 'Admin Note'} (Optional for approval, required for rejection)
              </label>
              <textarea
                id="adminNote"
                value={adminNote}
                onChange={(e) => {
                  setAdminNote(e.target.value);
                  if (errors.adminNote) setErrors((prev) => ({ ...prev, adminNote: '' }));
                }}
                placeholder={config.notePlaceholder || 'Add a note...'}
                rows={3}
                className={`w-full rounded-lg border ${
                  errors.adminNote ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
                } bg-transparent px-4 py-2 text-sm dark:border-gray-800 dark:text-white`}
                aria-invalid={!!errors.adminNote}
                aria-describedby={errors.adminNote ? 'adminNote-error' : undefined}
              />
              <FieldError field="adminNote" errors={errors} id="adminNote-error" />
            </div>
          )}

          {/* Action Buttons */}
          {isPending && (
            <div className="flex gap-2 pt-4">
              <button
                onClick={handleReject}
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-error-500 px-4 py-2 text-sm font-medium text-error-500 hover:bg-error-50 dark:hover:bg-error-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    {config.rejectButtonText || 'Reject'}
                  </>
                )}
              </button>
              <button
                onClick={handleApprove}
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    {config.approveButtonText || 'Approve'}
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
