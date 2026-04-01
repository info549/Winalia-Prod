'use client';

import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type LegalNameSupportModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function LegalNameSupportModal({ open, onClose }: LegalNameSupportModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'legal-name-support-description';

  return (
    <Modal open={open} onClose={onClose} title="Legal Name Change" descriptionId={descriptionId}>
      <motion.div
        className="space-y-4"
        variants={variants.fadeInUp(6)}
        initial="hidden"
        animate="visible"
      >
        <p
          id={descriptionId}
          className="text-sm text-gray-600 dark:text-white/70"
          aria-live="polite"
        >
          To update your legal name, please contact support with the appropriate documentation.
        </p>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
          <a
            href="mailto:support@winalia.com?subject=Legal%20Name%20Change%20Request"
            className="inline-flex items-center justify-center rounded-full bg-winalia-violet px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            aria-label="Contact Winalia support via email about legal name change"
          >
            Contact support
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            aria-label="Close legal name support modal"
          >
            Close
          </button>
        </div>
      </motion.div>
    </Modal>
  );
}
