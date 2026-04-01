'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import DecorationPreview, { type DecorationVariant } from '@/components/(app)/shop/DecorationPreview';

type DecorationOption = {
  id: string;
  variant: DecorationVariant;
  label: string;
  price: number;
};

type DecorationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  currentDecoration: DecorationVariant;
  decorationOptions: DecorationOption[];
};

export default function DecorationModal({
  isOpen,
  onClose,
  currentDecoration,
  decorationOptions,
}: DecorationModalProps) {
  const [selectedDecorationPreview, setSelectedDecorationPreview] = React.useState<DecorationVariant | null>(null);

  const handleClose = () => {
    onClose();
    setSelectedDecorationPreview(null);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Choose avatar decoration"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md dark:bg-black/60"
      onClick={handleClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.3 }}
        className="w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-br dark:from-[#131b36] dark:to-[#0a0f1d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">Choose Avatar Decoration</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/60">
              Select a frame to personalize your avatar display.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-gray-200 p-2 text-gray-600 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        </div>

        <div className="mb-6 max-h-[55vh] overflow-y-auto rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/5 dark:bg-white/5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {decorationOptions.map((option) => {
              const isSelected = selectedDecorationPreview === option.variant;
              const isCurrent = currentDecoration === option.variant;
              return (
                <motion.button
                  key={option.id}
                  type="button"
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedDecorationPreview(option.variant)}
                  className={`group flex flex-col gap-3 rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-winalia-violet shadow-lg shadow-winalia-violet/40 dark:shadow-winalia-violet/30'
                      : isCurrent
                      ? 'border-winalia-rose/50 shadow-md shadow-winalia-rose/20'
                      : 'border-gray-200 hover:border-gray-300 dark:border-white/10 dark:hover:border-white/20'
                  }`}
                >
                  <div className="relative mx-auto w-full max-w-[240px]">
                    <DecorationPreview variant={option.variant} />
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                        className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose text-xs font-bold text-white shadow-lg ring-2 ring-white dark:ring-white/60"
                      >
                        ✓
                      </motion.div>
                    )}
                    {isCurrent && !isSelected && (
                      <div className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-winalia-rose text-[10px] font-bold text-white shadow-md">
                        ●
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{option.label}</p>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700 dark:bg-white/10 dark:text-white/80">
                      <Image src="/Icons & Currencies/PNG/W-Coins-icon.png" alt="Coin" width={18} height={18} style={{ width: 18, height: 18, minWidth: 18, minHeight: 18 }} className="flex-shrink-0" unoptimized />
                      {option.price} Coins
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-gray-600 dark:text-white/60">
            {selectedDecorationPreview ? (
              <span className="font-medium text-gray-900 dark:text-white">Decoration selected - click confirm to apply</span>
            ) : (
              <span>Select a decoration from the grid above</span>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-gray-200 px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 sm:w-auto"
              onClick={handleClose}
            >
              Cancel
            </motion.button>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Link
                href="/shop/premium"
                className="block w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2.5 text-center text-sm font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
                onClick={handleClose}
              >
                Go to Shop
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
