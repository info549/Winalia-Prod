'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import ModalShell from './ModalShell';

export interface DefeatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DefeatModal({
  isOpen,
  onClose,
  onConfirm
}: DefeatModalProps) {
  return (
    <ModalShell 
      isOpen={isOpen} 
      onClose={onClose} 
      size="md"
      ariaLabel="Confirm defeat modal"
    >
      <div className="p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="mb-4 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500/20 to-red-500/10 border-2 border-red-500/30">
              <AlertCircle className="h-10 w-10 text-red-400" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Confirm Defeat</h2>
          <p className="text-gray-600 dark:text-white/70">
            Are you sure you want to declare defeat? This action cannot be undone and will end the match.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 rounded-xl border-2 border-gray-300 dark:border-white/10 bg-transparent px-6 py-3 text-sm sm:text-base font-bold text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-[#0d0b1a] transition-all"
            aria-label="Cancel defeat confirmation"
            type="button"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 rounded-xl bg-red-500 px-6 py-3 text-sm sm:text-base font-bold text-gray-900 dark:text-white shadow-md hover:shadow-lg hover:bg-red-500/90 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 focus:ring-offset-[#0d0b1a] transition-all"
            aria-label="Confirm defeat"
            type="button"
          >
            Confirm Defeat
          </motion.button>
        </div>
      </div>
    </ModalShell>
  );
}
