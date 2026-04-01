'use client';

import Modal from '@/components/ui/Modal';

export type EmailSentModalProps = {
  open: boolean;
  email: string;
  onClose: () => void;
  onResend: () => void;
};

export default function EmailSentModal({ open, email, onClose, onResend }: EmailSentModalProps) {
  const descriptionId = 'email-sent-description';

  return (
    <Modal open={open} onClose={onClose} title="Verification email sent" descriptionId={descriptionId}>
      <div className="space-y-4">
        <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70">
          We just sent a verification link to <span className="font-semibold text-gray-900 dark:text-white">{email}</span>.
          Please check your inbox and follow the instructions to confirm your new email address.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-500 dark:text-white/60 sm:text-sm">
            Didn&apos;t receive the email? Be sure to check your spam folder, or resend the message.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            >
              Close
            </button>
            <button
              type="button"
              onClick={onResend}
              className="inline-flex items-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              Resend
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
