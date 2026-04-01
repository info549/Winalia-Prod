"use client";

import React, { useRef } from 'react';
import { X, Plus, Minus, Wallet, Calendar, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { formatDateTime } from '@/lib/utils';
import type { UserWallet } from '@/types';

interface WalletHistoryModalProps {
  wallet: UserWallet;
  onClose: () => void;
  onAddBalance: () => void;
  onRemoveBalance: () => void;
}

export function WalletHistoryModal({
  wallet,
  onClose,
  onAddBalance,
  onRemoveBalance,
}: WalletHistoryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallet-history-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gray-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Enhanced Header */}
        <div className="sticky top-0 bg-gradient-to-r from-brand-50 to-purple-50 dark:from-gray-900 dark:to-gray-900 p-6 border-b border-gray-200 dark:border-gray-800 z-10 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-white">
                    {wallet.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success-500 border-2 border-white dark:border-gray-900 rounded-full" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 id="wallet-history-title" className="text-2xl font-bold text-gray-900 dark:text-white">
                    {wallet.username}
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-400 to-purple-600 text-white">
                    <Wallet className="w-3 h-3" />
                    Wallet
                  </span>
                </div>
                <div className="mt-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">{wallet.displayName}</p>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl hover:bg-white/50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              aria-label="Close wallet history"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">

          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-xl bg-gradient-to-br from-brand-50 to-purple-50 dark:from-brand-500/10 dark:to-purple-500/10 p-4 border border-brand-200 dark:border-brand-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-brand-100 dark:bg-brand-500/20">
                  <Wallet className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Balance</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {wallet.balance.toFixed(2)} W
              </p>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-success-50 to-emerald-50 dark:from-success-500/10 dark:to-emerald-500/10 p-4 border border-success-200 dark:border-success-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-success-100 dark:bg-success-500/20">
                  <TrendingUp className="w-4 h-4 text-success-600 dark:text-success-400" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Added</span>
              </div>
              <p className="text-2xl font-bold text-success-600 dark:text-success-400">+{wallet.totalAdded.toFixed(2)} W</p>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-error-50 to-red-50 dark:from-error-500/10 dark:to-red-500/10 p-4 border border-error-200 dark:border-error-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-error-100 dark:bg-error-500/20">
                  <TrendingDown className="w-4 h-4 text-error-600 dark:text-error-400" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Removed</span>
              </div>
              <p className="text-2xl font-bold text-error-600 dark:text-error-400">-{wallet.totalRemoved.toFixed(2)} W</p>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-500/10 dark:to-cyan-500/10 p-4 border border-blue-200 dark:border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-500/20">
                  <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Transactions</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{wallet.transactions.length}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onAddBalance}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-success-600 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" /> Add W-Coins
            </button>
            <button
              onClick={onRemoveBalance}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-error-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-error-600 transition-colors shadow-sm"
            >
              <Minus className="w-4 h-4" /> Remove W-Coins
            </button>
          </div>

          {/* Transaction History */}
          <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Admin Transactions</h3>
            </div>
            {wallet.transactions.length > 0 ? (
              <div className="space-y-3">
                {wallet.transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className={`p-4 rounded-lg border ${
                      tx.type === 'add'
                        ? 'border-success-200 bg-gradient-to-br from-success-50 to-emerald-50 dark:border-success-800 dark:from-success-900/20 dark:to-emerald-900/20'
                        : 'border-error-200 bg-gradient-to-br from-error-50 to-red-50 dark:border-error-800 dark:from-error-900/20 dark:to-red-900/20'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg ${
                          tx.type === 'add' ? 'bg-success-100 dark:bg-success-500/20' : 'bg-error-100 dark:bg-error-500/20'
                        }`}>
                          {tx.type === 'add' ? (
                            <Plus className="w-4 h-4 text-success-600 dark:text-success-400" />
                          ) : (
                            <Minus className="w-4 h-4 text-error-600 dark:text-error-400" />
                          )}
                        </div>
                        <span
                          className={`text-lg font-bold ${
                            tx.type === 'add' ? 'text-success-600 dark:text-success-400' : 'text-error-600 dark:text-error-400'
                          }`}
                        >
                          {tx.type === 'add' ? '+' : '-'}
                          {tx.amount.toFixed(2)} W
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDateTime(tx.createdAt)}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{tx.note}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Admin: {tx.adminName}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Activity className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No admin transactions for this user.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
