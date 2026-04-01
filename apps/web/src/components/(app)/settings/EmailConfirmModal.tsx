'use client';

import { useState, useEffect, FormEvent } from 'react';

import Modal from '@/components/ui/Modal';

export type EmailConfirmModalProps = {
  open: boolean;
  currentEmail: string;
  onClose: () => void;
  onConfirm: (newEmail: string) => void;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailConfirmModal({
  open,
  currentEmail,
  onClose,
  onConfirm,
}: EmailConfirmModalProps) {
  const [email, setEmail] = useState(currentEmail);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setEmail(currentEmail);
      setError(null);
      setTouched(false);
    }
  }, [open, currentEmail]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);

    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    onConfirm(email.trim());
  };

  const descriptionId = 'email-confirm-description';
  const errorId = 'email-error';

  return (
    <Modal open={open} onClose={onClose} title="Update email" descriptionId={descriptionId}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70">
          Enter the new email you want to use for your Winalia account. We will send a confirmation link to verify
          this address.
        </p>

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60">
            New email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (touched) {
                setError(null);
              }
            }}
            className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
            autoComplete="email"
            autoFocus
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : descriptionId}
          />
          {error && (
            <p id={errorId} className="text-xs text-red-500" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={!email.trim()}
          >
            Confirm
          </button>
        </div>
      </form>
    </Modal>
  );
}
