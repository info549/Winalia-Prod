'use client';

import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type ICloud2FAModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function ICloud2FAModal({ open, onClose, onConfirm }: ICloud2FAModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'icloud-twofa-description';

  return (
    <Modal open={open} onClose={onClose} title="Use iCloud Keychain for extra security" descriptionId={descriptionId}>
      <motion.div
        className="flex min-h-[55vh] flex-col justify-between space-y-6"
        variants={variants.fadeInUp(8)}
        initial="hidden"
        animate="visible"
        aria-live="polite"
      >
        <div className="space-y-4">
          <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70 sm:text-base">
            iCloud Keychain helps you create and auto-fill strong passwords and can approve new sign-ins on your Apple
            devices. When enabled together with your Apple ID two-factor authentication, your Winalia account gains an
            additional layer of protection.
          </p>

          <div className="space-y-3 rounded-3xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">
              Before you continue
            </p>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-white/70 sm:text-sm">
              <li>
                • Make sure <span className="font-semibold text-gray-900 dark:text-white">iCloud Keychain</span> is turned on in your Apple
                ID settings.
              </li>
              <li>
                • Confirm that <span className="font-semibold text-gray-900 dark:text-white">two-factor authentication</span> is enabled for
                your Apple ID.
              </li>
              <li>
                • Use a strong, unique password for your Winalia account and save it in iCloud Keychain.
              </li>
            </ul>
          </div>

          <p className="text-xs text-gray-500 dark:text-white/60 sm:text-sm">
            The next time you sign in to Winalia on an Apple device, your password will be filled from iCloud Keychain,
            and Apple may ask you to confirm the sign-in on a trusted device when needed.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            aria-label="Cancel iCloud Keychain setup"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
            aria-label="Confirm iCloud Keychain security"
          >
            Done
          </button>
        </div>
      </motion.div>
    </Modal>
  );
}
