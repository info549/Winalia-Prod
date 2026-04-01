'use client';

import React from 'react';
import { Clock, ArrowRight, Tag, AlertTriangle, User } from 'lucide-react';
import { DrawerShell } from '@/components/common/DrawerShell';
import { shopCurrencies } from '@/config/features';
import type { ShopPriceHistory } from '@/types';

const currencyChip: Record<string, string> = {
  'W-Coins': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  'USD': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  'EUR': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
};

function getCurrencySymbol(code: string) {
  return shopCurrencies.find(c => c.code === code)?.symbol ?? '';
}

interface PriceHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  productTitle: string;
  entries: ShopPriceHistory[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  totalCount: number;
  frequentChanges: boolean;
}

export function PriceHistoryDrawer({
  isOpen, onClose, productTitle, entries, loading, hasMore, onLoadMore, totalCount, frequentChanges,
}: PriceHistoryDrawerProps) {
  return (
    <DrawerShell
      isOpen={isOpen}
      onClose={onClose}
      title={`Price History`}
      footer={
        <div className="flex items-center justify-between w-full">
          <span className="text-xs text-text-color-muted">{totalCount} entries</span>
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors">Close</button>
        </div>
      }
    >
      <div className="space-y-4">
        <p className="text-sm font-medium text-text-color truncate">{productTitle}</p>

        {frequentChanges && (
          <div className="flex items-start gap-2 rounded-lg bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800 p-3">
            <AlertTriangle className="w-4 h-4 text-warning-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-warning-700 dark:text-warning-300">
              <strong>Frequent changes detected.</strong> This product has had 5+ price changes in the last 30 days.
            </p>
          </div>
        )}

        {loading && entries.length === 0 ? (
          <div className="space-y-3 animate-pulse">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-1 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-700" />
                  <div className="h-4 w-40 rounded bg-gray-100 dark:bg-gray-800" />
                  <div className="h-3 w-28 rounded bg-gray-100 dark:bg-gray-800" />
                </div>
              </div>
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="w-8 h-8 text-text-color-muted mx-auto mb-2" />
            <p className="text-sm text-text-color-secondary">No price history yet.</p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border-color" />

            <div className="space-y-4">
              {entries.map((entry, idx) => {
                const isIncrease = entry.newAmount > entry.oldAmount;
                const isDecrease = entry.newAmount < entry.oldAmount;
                const sym = getCurrencySymbol(entry.currency);
                const chipClass = currencyChip[entry.currency] ?? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';

                return (
                  <div key={entry.id} className="relative pl-6">
                    {/* Timeline dot */}
                    <div className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-surface ${
                      isDecrease ? 'bg-success-500' : isIncrease ? 'bg-warning-500' : 'bg-gray-400'
                    }`} />

                    <div className="rounded-lg border border-border-color bg-surface p-3 space-y-2">
                      {/* Currency chip + date */}
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${chipClass}`}>
                          {entry.currency}
                        </span>
                        <span className="text-xs text-text-color-muted">
                          {new Date(entry.changedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>

                      {/* Old → New */}
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-text-color-muted line-through">{sym}{entry.oldAmount.toLocaleString()}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-text-color-muted flex-shrink-0" />
                        <span className={`font-semibold ${isDecrease ? 'text-success-600' : isIncrease ? 'text-warning-600' : 'text-text-color'}`}>
                          {sym}{entry.newAmount.toLocaleString()}
                        </span>
                        {entry.newAmount === 0 && (
                          <span className="inline-flex px-1.5 py-0.5 text-[10px] font-medium rounded bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300">FREE</span>
                        )}
                      </div>

                      {/* Discount reason */}
                      {entry.discountApplied && (
                        <div className="flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400">
                          <Tag className="w-3 h-3" />
                          <span>{entry.discountApplied}</span>
                        </div>
                      )}

                      {/* Admin */}
                      <div className="flex items-center gap-1.5 text-xs text-text-color-muted">
                        <User className="w-3 h-3" />
                        <span>{entry.changedBy}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {hasMore && (
              <div className="text-center pt-4">
                <button
                  onClick={onLoadMore}
                  disabled={loading}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover disabled:opacity-50 transition-colors"
                >
                  {loading ? 'Loading…' : 'Load More'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </DrawerShell>
  );
}
