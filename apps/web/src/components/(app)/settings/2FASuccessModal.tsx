'use client';

import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type TwoFASuccessModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function TwoFASuccessModal({ open, onClose }: TwoFASuccessModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'twofa-success-description';

  return (
    <Modal open={open} onClose={onClose} title="Two-Factor Authentication Enabled" descriptionId={descriptionId}>
      <motion.div
        className="space-y-4"
        variants={variants.fadeInUp(8)}
        initial="hidden"
        animate="visible"
        aria-live="polite"
      >
        <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70">
          Your account is now more secure. We'll ask for a verification code from your authenticator app when you sign
          in from new devices or locations.
        </p>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-100 sm:text-sm">
          <p className="font-semibold">Recovery codes (coming soon)</p>
          <p className="mt-1 text-[11px] sm:text-xs">
            In a future update, you'll be able to generate one-time recovery codes to use if you ever lose access to
            your authenticator app.
          </p>
        </div>

        <div className="flex items-center justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
            aria-label="Close success dialog"
          >
            Done
          </button>
        </div>
      </motion.div>
    </Modal>
  );
}
