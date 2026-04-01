"use client";

import React, { useState, useRef } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';

interface AdjustBalanceModalProps {
  username: string;
  currentBalance: number;
  action: 'add' | 'remove';
  onClose: () => void;
  onAdjust: (action: 'add' | 'remove', amount: number, note: string) => Promise<boolean>;
  isSubmitting: boolean;
  currency?: string;
}

export function AdjustBalanceModal({
  username,
  currentBalance,
  action,
  onClose,
  onAdjust,
  isSubmitting,
  currency = 'W-Coins',
}: AdjustBalanceModalProps) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    // Validate
    const newErrors: Record<string, string> = {};
    const parsedAmount = parseFloat(amount);

    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    if (action === 'remove' && parsedAmount > currentBalance) {
      newErrors.amount = 'Insufficient balance';
    }

    if (!note.trim()) {
      newErrors.note = 'Note is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    const success = await onAdjust(action, parsedAmount, note);
    if (success) {
      setAmount('');
      setNote('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adjust-balance-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-md w-[calc(100%-2rem)] rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="adjust-balance-title" className="text-xl font-bold text-gray-900 dark:text-white">
            {action === 'add' ? 'Add' : 'Remove'} {currency}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            aria-label="Close adjust balance modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              User: <span className="font-medium text-gray-900 dark:text-white">{username}</span>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Current Balance:{' '}
              <span className="font-medium text-gray-900 dark:text-white">
                {currentBalance.toFixed(2)} {currency}
              </span>
            </p>
          </div>
          <div>
            <label
              htmlFor="adjustAmount"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Amount ({currency})
            </label>
            <input
              id="adjustAmount"
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
              }}
              placeholder="Enter amount"
              className={`w-full h-10 rounded-lg border ${
                errors.amount ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
              } bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white`}
              aria-invalid={!!errors.amount}
              aria-describedby={errors.amount ? 'adjustAmount-error' : undefined}
              min="0"
              step="0.01"
            />
            {errors.amount && (
              <p id="adjustAmount-error" className="mt-1 text-sm text-error-500">
                {errors.amount}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="adjustNote"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Note (Required)
            </label>
            <textarea
              id="adjustNote"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (errors.note) setErrors((prev) => ({ ...prev, note: '' }));
              }}
              placeholder="Reason for adjustment..."
              rows={3}
              className={`w-full rounded-lg border ${
                errors.note ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
              } bg-transparent px-4 py-2 text-sm dark:border-gray-800 dark:text-white`}
              aria-invalid={!!errors.note}
              aria-describedby={errors.note ? 'adjustNote-error' : undefined}
            />
            {errors.note && (
              <p id="adjustNote-error" className="mt-1 text-sm text-error-500">
                {errors.note}
              </p>
            )}
          </div>
          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                setErrors({});
              }}
              disabled={isSubmitting}
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed ${
                action === 'add' ? 'bg-success-500 hover:bg-success-600' : 'bg-error-500 hover:bg-error-600'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `${action === 'add' ? 'Add' : 'Remove'} ${currency}`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
