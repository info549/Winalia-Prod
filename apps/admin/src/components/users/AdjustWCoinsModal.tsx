"use client";

import React, { useState, useRef } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { adjustWCoinsSchema, adjustWCoinsWithBalance, parseForm, FieldError } from '@/lib/validation';
import type { User } from '@/types';

interface AdjustWCoinsModalProps {
  user: User;
  action: 'add' | 'remove';
  onClose: () => void;
  onAdjust: (action: 'add' | 'remove', amount: number, note: string) => Promise<boolean>;
  isSubmitting: boolean;
}

export function AdjustWCoinsModal({
  user,
  action,
  onClose,
  onAdjust,
  isSubmitting,
}: AdjustWCoinsModalProps) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const clearFieldError = (field: string) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const parsedAmount = parseFloat(amount) || 0;
    const schema = action === 'remove'
      ? adjustWCoinsWithBalance(user.balance)
      : adjustWCoinsSchema;

    const result = parseForm(schema, { amount: parsedAmount, note });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const success = await onAdjust(action, result.data.amount, result.data.note);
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
      aria-labelledby="wcoins-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-md w-[calc(100%-2rem)] rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="wcoins-title" className="text-xl font-bold text-gray-900 dark:text-white">
            {action === 'add' ? 'Add' : 'Remove'} W-Coins
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            aria-label="Close W-Coins modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              User: <span className="font-medium text-gray-900 dark:text-white">{user.username}</span>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Current Balance:{' '}
              <span className="font-medium text-gray-900 dark:text-white">
                {user.balance.toFixed(2)} W-Coins
              </span>
            </p>
          </div>
          <div>
            <label
              htmlFor="wCoinsAmount"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Amount (W-Coins)
            </label>
            <input
              id="wCoinsAmount"
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearFieldError('amount');
              }}
              placeholder="Enter amount"
              className={`w-full h-10 rounded-lg border ${
                errors.amount ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
              } bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white`}
              aria-invalid={!!errors.amount}
              aria-describedby={errors.amount ? 'wCoinsAmount-error' : undefined}
              min="0"
              step="0.01"
            />
            <FieldError field="amount" errors={errors} id="wCoinsAmount-error" />
          </div>
          <div>
            <label
              htmlFor="wCoinsNote"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Note (Required)
            </label>
            <textarea
              id="wCoinsNote"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                clearFieldError('note');
              }}
              placeholder="Reason for adjustment..."
              rows={3}
              className={`w-full rounded-lg border ${
                errors.note ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
              } bg-transparent px-4 py-2 text-sm dark:border-gray-800 dark:text-white`}
              aria-invalid={!!errors.note}
              aria-describedby={errors.note ? 'wCoinsNote-error' : undefined}
            />
            <FieldError field="note" errors={errors} id="wCoinsNote-error" />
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
                `${action === 'add' ? 'Add' : 'Remove'} W-Coins`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
