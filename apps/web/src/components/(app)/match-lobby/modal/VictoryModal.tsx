'use client';

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import ModalShell from './ModalShell';

export interface VictoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  matchPrize: number;
}

export default function VictoryModal({
  isOpen,
  onClose,
  onConfirm,
  matchPrize
}: VictoryModalProps) {
  return (
    <ModalShell 
      isOpen={isOpen} 
      onClose={onClose} 
      size="md"
      ariaLabel="Confirm victory modal"
    >
      <div className="p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="mb-4 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-500/20 to-green-500/10 border-2 border-green-500/30">
              <Trophy className="h-10 w-10 text-green-400" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Confirm Victory</h2>
          <p className="text-gray-600 dark:text-white/70 mb-2">
            This will confirm you as the winner of the match. Your opponent will have 15 minutes to review the result before it's finalized.
          </p>
          <div className="rounded-xl bg-gradient-to-r from-winalia-rose/20 to-winalia-violet/20 p-3 mb-6 shadow-md shadow-winalia-rose/10">
            <p className="text-sm text-gray-600 dark:text-white/70">
              Premium members get a <span className="font-bold text-gray-900 dark:text-white">5-minute</span> review time.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 rounded-xl border-2 border-gray-300 dark:border-white/10 bg-transparent px-6 py-3 text-sm sm:text-base font-bold text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-[#0d0b1a] transition-all"
            aria-label="Cancel victory confirmation"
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
            className="flex-1 rounded-xl bg-gradient-to-r from-winalia-rose to-winalia-violet px-6 py-3 text-sm sm:text-base font-bold text-gray-900 dark:text-white shadow-md hover:shadow-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-2 focus:ring-offset-[#0d0b1a] transition-all"
            aria-label="Confirm victory"
            type="button"
          >
            Confirm Victory
          </motion.button>
        </div>
      </div>
    </ModalShell>
  );
}
