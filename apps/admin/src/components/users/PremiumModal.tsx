"use client";

import React, { useState, useRef } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import type { User } from '@/types';

interface PremiumModalProps {
  user: User;
  action: 'grant' | 'remove';
  onClose: () => void;
  onUpdatePremium: (action: 'grant' | 'remove', tier?: 'plus' | 'premium') => Promise<boolean>;
  isSubmitting: boolean;
}

export function PremiumModal({
  user,
  action,
  onClose,
  onUpdatePremium,
  isSubmitting,
}: PremiumModalProps) {
  const [selectedTier, setSelectedTier] = useState<'plus' | 'premium'>('plus');
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const success = await onUpdatePremium(action, action === 'grant' ? selectedTier : undefined);
    if (success) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="premium-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-md w-[calc(100%-2rem)] rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="premium-title" className="text-xl font-bold text-gray-900 dark:text-white">
            {action === 'grant' ? 'Grant Premium' : 'Remove Premium'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            aria-label="Close premium modal"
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
              Current Tier:{' '}
              <span className="font-medium text-gray-900 dark:text-white capitalize">
                {user.premiumTier}
              </span>
            </p>
          </div>
          {action === 'grant' ? (
            <div>
              <label
                htmlFor="premiumTier"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Select Premium Tier
              </label>
              <select
                id="premiumTier"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value as 'plus' | 'premium')}
                className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
              >
                <option value="plus">Plus</option>
                <option value="premium">Premium</option>
              </select>
              <div className="mt-3 p-3 rounded-lg bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-700">
                <p className="text-xs text-warning-700 dark:text-warning-400">
                  {selectedTier === 'plus'
                    ? 'Plus: 5% tip fee, enhanced features'
                    : 'Premium: 0% tip fee, all features unlocked'}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-700">
              <p className="text-sm text-warning-700 dark:text-warning-400">
                This will remove the user's premium status and revert them to the free tier.
              </p>
            </div>
          )}
          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-warning-500 px-4 py-2 text-sm font-medium text-white hover:bg-warning-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : action === 'grant' ? (
                'Grant Premium'
              ) : (
                'Remove Premium'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
