'use client';

import { motion } from 'framer-motion';
import { ShieldMinus } from 'lucide-react';
import ModalShell from './ModalShell';

export interface RankedDefeatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentElo?: number;
  eloLoss?: number;
}

const DEFAULT_ELO_LOSS = 24;

export default function RankedDefeatModal({
  isOpen,
  onClose,
  onConfirm,
  currentElo = 0,
  eloLoss = DEFAULT_ELO_LOSS,
}: RankedDefeatModalProps) {
  const eloAfterLoss = Math.max(0, currentElo - eloLoss);
  const formattedCurrentElo = currentElo.toLocaleString();
  const lossDisplay = `-${eloLoss}`;

  const progressBefore = Math.max(0, Math.min(1, (currentElo % 100) / 100));
  const progressAfter = Math.max(0, Math.min(1, (eloAfterLoss % 100) / 100));
  
  const formatProgress = (value: number) => `${Math.round(value * 100)}%`;
  const progressDrop = Math.max(0, progressBefore - progressAfter);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      ariaLabel="Confirm defeat modal"
    >
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff4665]/30 to-[#ff0f7b]/10 border border-[#ff4e8a]/40 shadow-[0_0_40px_rgba(255,78,138,0.35)]">
            <ShieldMinus className="h-7 w-7 text-[#ff6d91]" />
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-gray-900 dark:text-white">Declare Loss</p>
            <p className="text-sm text-gray-600 dark:text-white/70">
              Are you sure you want to declare defeat for this ranked match? This action is final and cannot be undone.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-rose-400/30 bg-rose-400/5 p-4 sm:p-5 space-y-5 shadow-[0_0_20px_rgba(244,63,94,0.15)]">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-sm font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wide">
              <span>Ranked points</span>
              <span className="text-[#ff7edb]">{lossDisplay} ELO</span>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-rose-50 via-pink-50 to-white dark:from-[#2a0e25] dark:via-[#180713] dark:to-[#10040c] p-4 flex flex-wrap items-center gap-4 border border-rose-400/20">
              <div className="flex-1 min-w-[140px]">
                <p className="text-xs uppercase tracking-wide text-gray-600 dark:text-white/50">Current ELO</p>
                <p className="text-xl font-semibold text-gray-900 dark:text-white">{formattedCurrentElo}</p>
              </div>
              <div className="flex-1 min-w-[140px]">
                <p className="text-xs uppercase tracking-wide text-gray-600 dark:text-white/50">ELO after loss</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{eloAfterLoss.toLocaleString()}</p>
              </div>
              <div className="rounded-full bg-rose-100 dark:bg-[#2a1224]/80 px-4 py-2 text-sm font-semibold text-rose-600 dark:text-white/90 border border-rose-400/30">
                {lossDisplay}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-gray-600 dark:text-white/50">
              <span>Progress to next rank</span>
              <span className="text-gray-600 dark:text-white/70">
                {formatProgress(progressBefore)} → {formatProgress(progressAfter)}
              </span>
            </div>
            <div className="relative h-2 rounded-full bg-rose-400/10 overflow-hidden border border-rose-400/20">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#ff7edb] to-[#a855f7]"
                style={{ width: `${progressBefore * 100}%` }}
              />
              {progressDrop > 0 && (
                <div
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-transparent via-[#ff4e8a]/30 to-transparent"
                  style={{
                    left: `${progressAfter * 100}%`,
                    width: `${progressDrop * 100}%`
                  }}
                />
              )}
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#ff7edb] to-[#a855f7] opacity-60"
                style={{ width: `${progressAfter * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 dark:border-white/15 bg-transparent px-6 py-3 text-sm sm:text-base font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] transition-all"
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
            className="flex-1 rounded-xl bg-gradient-to-r from-[#ff4665] to-[#ff0f7b] px-6 py-3 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#ff0f7b]/30 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#ff0f7b]/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] transition-all"
            type="button"
          >
            Declare Loss
          </motion.button>
        </div>
      </div>
    </ModalShell>
  );
}
