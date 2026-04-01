'use client';

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import ModalShell from './ModalShell';

export interface RankedVictoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentElo?: number;
  eloGain?: number;
}

const DEFAULT_ELO_GAIN = 24;

export default function RankedVictoryModal({
  isOpen,
  onClose,
  onConfirm,
  currentElo = 0,
  eloGain = DEFAULT_ELO_GAIN,
}: RankedVictoryModalProps) {
  const eloAfterWin = Math.max(0, currentElo + eloGain);
  const formattedCurrentElo = currentElo.toLocaleString();
  const gainDisplay = `+${eloGain}`;

  const progressBefore = Math.max(0, Math.min(1, (currentElo % 100) / 100));
  const progressAfter = Math.max(0, Math.min(1, (eloAfterWin % 100) / 100));

  const formatProgress = (value: number) => `${Math.round(value * 100)}%`;
  const progressGain = Math.max(0, progressAfter - progressBefore);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      ariaLabel="Confirm victory modal"
    >
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/30 to-emerald-300/10 border border-emerald-400/40 shadow-[0_0_40px_rgba(16,185,129,0.35)]">
            <Trophy className="h-7 w-7 text-emerald-500 dark:text-emerald-200" />
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-gray-900 dark:text-white">Declare Victory</p>
            <p className="text-sm text-gray-600 dark:text-white/70">
              Are you sure you want to declare victory for this ranked match? Your opponent will have 15 minutes to review before it is finalized.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-4 sm:p-5 space-y-5 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-sm font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wide">
              <span>Ranked points</span>
              <span className="text-emerald-600 dark:text-emerald-300">{gainDisplay} ELO</span>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-emerald-50 to-white dark:from-[#0f2119] dark:via-[#0b1a13] dark:to-[#08110c] p-4 flex flex-wrap items-center gap-4 border border-emerald-400/20">
              <div className="flex-1 min-w-[140px]">
                <p className="text-xs uppercase tracking-wide text-gray-600 dark:text-white/50">Current ELO</p>
                <p className="text-xl font-semibold text-gray-900 dark:text-white">{formattedCurrentElo}</p>
              </div>
              <div className="flex-1 min-w-[140px]">
                <p className="text-xs uppercase tracking-wide text-gray-600 dark:text-white/50">ELO after win</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{eloAfterWin.toLocaleString()}</p>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-200 border border-emerald-300/40">
                {gainDisplay}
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
            <div className="relative h-2 rounded-full bg-emerald-400/10 overflow-hidden border border-emerald-400/20">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500"
                style={{ width: `${progressBefore * 100}%` }}
              />
              {progressGain > 0 && (
                <div
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent"
                  style={{
                    left: `${progressBefore * 100}%`,
                    width: `${progressGain * 100}%`
                  }}
                />
              )}
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500 opacity-60"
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
            className="flex-1 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-500 px-6 py-3 text-sm sm:text-base font-bold text-white shadow-lg shadow-emerald-500/30 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] transition-all"
            type="button"
          >
            Declare Win
          </motion.button>
        </div>
      </div>
    </ModalShell>
  );
}
