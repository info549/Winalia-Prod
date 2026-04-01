"use client";

import React, { useRef } from 'react';
import { X, Wallet, Calendar, CreditCard, Hash, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import type { ManualDeposit } from '@/types';

interface DepositDetailsModalProps {
  deposit: ManualDeposit | null;
  onClose: () => void;
}

export function DepositDetailsModal({ deposit, onClose }: DepositDetailsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  if (!deposit) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-success-500" />;
      case 'pending':
      case 'processing':
        return <Clock className="w-5 h-5 text-warning-500" />;
      case 'rejected':
      case 'failed':
        return <XCircle className="w-5 h-5 text-error-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deposit-details-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-2xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-brand-100 dark:bg-brand-500/20">
              <Wallet className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            </div>
            <h2 id="deposit-details-title" className="text-xl font-bold text-gray-900 dark:text-white">
              Deposit Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close deposit details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Badge */}
        <div className="mb-6 flex items-center gap-2">
          {getStatusIcon(deposit.status)}
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(deposit.status)}`}>
            {deposit.status.charAt(0).toUpperCase() + deposit.status.slice(1)}
          </span>
        </div>

        {/* Transaction Details */}
        <div className="space-y-6">
          {/* User & Amount Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">User</p>
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">{deposit.username}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{deposit.displayName}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Amount</p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">€{deposit.amount.toFixed(2)}</p>
              <p className="text-sm text-brand-600 dark:text-brand-400">{deposit.amount.toFixed(2)} W-Coins</p>
            </div>
          </div>

          {/* Payment Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Payment Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                <CreditCard className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Payment Method</p>
                  <p className="font-medium text-gray-900 dark:text-white capitalize">{deposit.paymentMethod}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                <Hash className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Transaction Reference</p>
                  <p className="font-mono text-sm text-gray-900 dark:text-white break-all">{deposit.transactionRef}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Timeline</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Created</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{formatDateTime(deposit.createdAt)}</p>
                </div>
              </div>
              {deposit.processedAt && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <CheckCircle className="w-5 h-5 text-success-500" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Processed</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{formatDateTime(deposit.processedAt)}</p>
                    {deposit.processedBy && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">by {deposit.processedBy}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Admin Note (if exists) */}
          {deposit.adminNote && (
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-xs font-medium text-blue-900 dark:text-blue-300 mb-1">Note</p>
              <p className="text-sm text-blue-800 dark:text-blue-200">{deposit.adminNote}</p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
