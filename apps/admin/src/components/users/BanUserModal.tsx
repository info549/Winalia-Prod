"use client";

import React, { useState, useRef } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { banUserSchema, parseForm, FieldError } from '@/lib/validation';
import type { User, BanDuration } from '@/types';

interface BanUserModalProps {
  user: User;
  onClose: () => void;
  onBan: (duration: BanDuration, reason: string) => Promise<boolean>;
  isSubmitting: boolean;
}

export function BanUserModal({ user, onClose, onBan, isSubmitting }: BanUserModalProps) {
  const [banDuration, setBanDuration] = useState<BanDuration>('24h');
  const [banReason, setBanReason] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  const clearFieldError = (field: string) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const result = parseForm(banUserSchema, { duration: banDuration, reason: banReason });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const success = await onBan(result.data.duration as BanDuration, result.data.reason);
    if (success) {
      setBanReason('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ban-user-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-md w-[calc(100%-2rem)] rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="ban-user-title" className="text-xl font-bold text-gray-900 dark:text-white">
            Ban User
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            aria-label="Close ban user modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 rounded-lg bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-700">
            <p className="text-sm text-error-700 dark:text-error-400">
              You are about to ban <strong>{user.username}</strong>. This will prevent them from
              accessing the platform.
            </p>
          </div>
          <div>
            <label
              htmlFor="banDuration"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Ban Duration
            </label>
            <select
              id="banDuration"
              value={banDuration}
              onChange={(e) => setBanDuration(e.target.value as BanDuration)}
              className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
            >
              <option value="24h">24 Hours</option>
              <option value="3d">3 Days</option>
              <option value="1w">1 Week</option>
              <option value="lifetime">Lifetime (Permanent)</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="banReason"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Ban Reason (Required)
            </label>
            <textarea
              id="banReason"
              value={banReason}
              onChange={(e) => {
                setBanReason(e.target.value);
                clearFieldError('reason');
              }}
              placeholder="Enter the reason for banning this user..."
              rows={4}
              className={`w-full rounded-lg border ${
                errors.reason ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
              } bg-transparent px-4 py-2 text-sm dark:border-gray-800 dark:text-white`}
              aria-invalid={!!errors.reason}
              aria-describedby={errors.reason ? 'reason-error' : undefined}
              required
            />
            <FieldError field="reason" errors={errors} />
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
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-error-500 px-4 py-2 text-sm font-medium text-white hover:bg-error-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Banning...
                </>
              ) : (
                'Ban User'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
