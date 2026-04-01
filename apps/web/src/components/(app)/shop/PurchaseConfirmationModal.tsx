'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';

type PurchaseState = 'confirm' | 'processing' | 'success' | 'error';

interface PurchaseConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<{ success: boolean; message?: string }>;
  productName: string;
  productImage?: string;
  productPrice: number;
  productType: string;
}

export default function PurchaseConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  productName,
  productImage,
  productPrice,
  productType,
}: PurchaseConfirmationModalProps) {
  const [purchaseState, setPurchaseState] = useState<PurchaseState>('confirm');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleConfirm = async () => {
    setPurchaseState('processing');
    try {
      const result = await onConfirm();
      if (result.success) {
        setPurchaseState('success');
        setTimeout(() => {
          handleClose();
        }, 2000);
      } else {
        setPurchaseState('error');
        setErrorMessage(result.message || 'Insufficient balance to complete this purchase.');
      }
    } catch (error) {
      setPurchaseState('error');
      setErrorMessage('An error occurred while processing your purchase.');
    }
  };

  const handleClose = () => {
    setPurchaseState('confirm');
    setErrorMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {purchaseState !== 'processing' && (
                <button
                  type="button"
                  onClick={handleClose}
                  className="absolute right-4 top-4 z-10 rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              )}

              <div className="flex flex-col items-center gap-6 p-8 text-center">
                {purchaseState === 'processing' && (
                  <>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#6f4bff] via-[#a550ff] to-[#ff4f87] p-0.5">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-[#0a0c18]">
                        <Loader2 className="h-8 w-8 animate-spin text-winalia-violet dark:text-white" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Processing...</h2>
                      <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Please wait while we process your purchase.</p>
                    </div>
                  </>
                )}

                {purchaseState === 'success' && (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 p-0.5"
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-[#0a0c18]">
                        <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-500" />
                      </div>
                    </motion.div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Purchase Successful!</h2>
                      <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Your item has been added to your inventory.</p>
                    </div>
                  </>
                )}

                {purchaseState === 'error' && (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 p-0.5"
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-[#0a0c18]">
                        <XCircle className="h-8 w-8 text-red-600 dark:text-red-500" />
                      </div>
                    </motion.div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Purchase Failed</h2>
                      <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Review your purchase details.</p>
                    </div>
                  </>
                )}

                {purchaseState === 'confirm' && (
                  <>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#6f4bff] via-[#a550ff] to-[#ff4f87] p-0.5">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-[#0a0c18]">
                        <motion.img
                          src="/Icons & Currencies/PNG/W-Coins-icon.png"
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10"
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 0.6, ease: 'easeInOut' }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h2 id="modal-title" className="text-2xl font-bold text-gray-900 dark:text-white">
                        Confirm Purchase
                      </h2>
                      <p className="mt-2 text-sm text-gray-600 dark:text-white/60">
                        Are you sure you want to purchase this {productType.toLowerCase()}?
                      </p>
                    </div>
                  </>
                )}

                {(purchaseState === 'confirm' || purchaseState === 'processing') && productImage && (
                  <div className="relative aspect-square w-32 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                    <Image
                      src={productImage}
                      alt={productName}
                      width={128}
                      height={128}
                      className="h-full w-full object-contain p-2"
                    />
                  </div>
                )}

                {(purchaseState === 'confirm' || purchaseState === 'processing') && (
                  <div className="w-full space-y-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-600 dark:text-white/70">Item</span>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{productName}</p>
                    </div>
                    <div className="h-px bg-gray-200 dark:bg-white/10" />
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-600 dark:text-white/70">Price</span>
                      <div className="flex items-center gap-2">
                        <img src="/Icons & Currencies/PNG/W-Coins-icon.png" alt="" width={20} height={20} style={{ width: 20, height: 20, minWidth: 20, minHeight: 20 }} className="flex-shrink-0 object-contain" />
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">{productPrice}</h2>
                      </div>
                    </div>
                  </div>
                )}

                {purchaseState === 'confirm' && (
                  <div className="flex w-full gap-3">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="flex-1 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirm}
                      className="flex-1 rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
                    >
                      Confirm Purchase
                    </button>
                  </div>
                )}

                {purchaseState === 'error' && (
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all duration-200 hover:bg-gray-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  >
                    Close
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
