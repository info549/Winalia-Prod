'use client';

import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type DeleteAccountModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<boolean | void> | boolean | void;
  isDeleting?: boolean;
};

export default function DeleteAccountModal({
  open,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeleteAccountModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'delete-account-description';

  const [confirmText, setConfirmText] = useState('');
  const [didSucceed, setDidSucceed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setConfirmText('');
    setDidSucceed(false);
  }, [open]);

  const isValid = confirmText.trim().toUpperCase() === 'DELETE';

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isValid || isDeleting || didSucceed) return;
    const result = await onConfirm();
    if (result === false) return;
    setDidSucceed(true);
  };

  const handleRequestClose = () => {
    if (didSucceed) {
      onClose();
      return;
    }

    if (typeof window === 'undefined') {
      onClose();
      return;
    }

    // Provide a warning before closing via Escape, backdrop, or close button.
    const confirmed = window.confirm(
      'Are you sure you want to cancel account deletion? Your account will not be scheduled for deletion.',
    );
    if (confirmed) {
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title="Delete Account"
      descriptionId={descriptionId}
      roleType="alertdialog"
    >
      <motion.form
        onSubmit={handleSubmit}
        className="flex h-full flex-col justify-between space-y-6 sm:min-h-[50vh]"
        variants={variants.fadeInUp(10)}
        initial="hidden"
        animate="visible"
        exit="hidden"
        aria-describedby={descriptionId}
      >
        {/* Screen readers will announce this description, including a brief summary of consequences. */}
        <p id={descriptionId} className="sr-only">
          Deleting your account is permanent. You will permanently lose your match history, balances, rewards,
          teams, and saved settings.
        </p>

        {didSucceed ? (
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-emerald-400 sm:text-base">
                Account scheduled for deletion
              </p>
              <p
                id={descriptionId}
                className="text-xs text-emerald-100/90 sm:text-sm"
              >
                You have 30 days to cancel this request by re-activating your account.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-3 sm:p-4">
              <p className="text-xs text-emerald-50/90 sm:text-sm">
                During this grace period your profile will be hidden and you will not be able to join new matches.
              </p>
              <button
                type="button"
                className="inline-flex text-xs font-semibold text-emerald-200 underline-offset-2 hover:underline sm:text-sm"
                aria-label="Re-activate account (coming soon)"
              >
                Re-activate account (coming soon)
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-red-600 dark:text-red-400 sm:text-base">
                  Delete Account
                </p>
                <p className="text-xs text-red-600/90 dark:text-red-200/90 sm:text-sm">
                  This action is permanent and cannot be undone.
                </p>
              </div>

              <div className="space-y-3 rounded-3xl border border-red-500/30 bg-red-950/40 p-3 sm:p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-red-200/90 sm:text-[11px]">
                  You will permanently lose:
                </p>
                <div className="max-h-48 overflow-y-auto pr-1 text-xs text-red-100/90 sm:text-sm">
                  <ul className="list-disc space-y-1 pl-5">
                    <li>All match history and statistics.</li>
                    <li>Any remaining funds or balances in your account.</li>
                    <li>Access to ranked progress, rewards, and battle pass items.</li>
                    <li>Teams, parties, and invitations associated with your profile.</li>
                    <li>Saved settings, preferences, and security configurations.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-2 rounded-2xl border border-white/10 bg-black/40 p-3 sm:p-4">
                <p className="text-xs font-semibold text-white sm:text-sm">Looking for a softer option?</p>
                <p className="text-xs text-white/70 sm:text-sm">
                  You can temporarily hide your profile and stop receiving emails without deleting everything.
                </p>
                <button
                  type="button"
                  className="inline-flex text-xs font-semibold text-violet-300 underline-offset-2 hover:underline sm:text-sm"
                  aria-label="Learn more about deactivating your account instead"
                >
                  Deactivate instead (coming soon)
                </button>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="delete-confirm-input"
                  className="text-xs font-medium text-red-100/90 sm:text-sm"
                >
                  To confirm, type <span className="font-semibold">DELETE</span> in all caps
                </label>
                <input
                  id="delete-confirm-input"
                  type="text"
                  value={confirmText}
                  onChange={(event) => setConfirmText(event.target.value)}
                  className="w-full rounded-2xl border border-red-500/40 bg-black/50 px-4 py-3 text-base text-red-50 placeholder:text-red-300/60 focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-500/70 sm:text-lg"
                  placeholder="DELETE"
                  autoComplete="off"
                  aria-required="true"
                  aria-invalid={!isValid && confirmText.length > 0}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-gray-200 px-5 py-2 text-base font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
                aria-label="Cancel account deletion"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isValid || isDeleting}
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-red-600 px-5 py-2 text-base font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-red-500 dark:hover:bg-red-600"
                aria-label="Permanently delete account"
              >
                {isDeleting ? 'Deleting…' : 'Delete Account'}
              </button>
            </div>
          </>
        )}
      </motion.form>
    </Modal>
  );
}
