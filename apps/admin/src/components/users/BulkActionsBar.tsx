import React from 'react';
import { Download, Ban, Mail, Crown, ShieldCheck, X } from 'lucide-react';

interface BulkActionsBarProps {
  selectedCount: number;
  onExport: () => void;
  onBan: () => void;
  onEmail: () => void;
  onGrantPremium: () => void;
  onVerifyKYC: () => void;
  onClearSelection: () => void;
}

export function BulkActionsBar({
  selectedCount,
  onExport,
  onBan,
  onEmail,
  onGrantPremium,
  onVerifyKYC,
  onClearSelection,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-in slide-in-from-bottom-4">
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xl p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-100 dark:bg-brand-500/20">
            <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
              {selectedCount}
            </span>
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">
              selected
            </span>
          </div>

          <div className="h-8 w-px bg-gray-200 dark:bg-gray-800" />

          <div className="flex items-center gap-2">
            <button
              onClick={onExport}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors text-sm font-medium"
              title="Export selected users"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>

            <button
              onClick={onEmail}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
              title="Send email to selected users"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Email</span>
            </button>

            <button
              onClick={onGrantPremium}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-warning-300 dark:border-warning-700 text-warning-700 dark:text-warning-300 hover:bg-warning-50 dark:hover:bg-warning-900/20 transition-colors text-sm font-medium"
              title="Grant premium to selected users"
            >
              <Crown className="w-4 h-4" />
              <span className="hidden sm:inline">Premium</span>
            </button>

            <button
              onClick={onVerifyKYC}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm font-medium"
              title="Verify KYC for selected users"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Verify KYC</span>
            </button>

            <button
              onClick={onBan}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-error-300 dark:border-error-700 text-error-700 dark:text-error-300 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors text-sm font-medium"
              title="Ban selected users"
            >
              <Ban className="w-4 h-4" />
              <span className="hidden sm:inline">Ban</span>
            </button>
          </div>

          <div className="h-8 w-px bg-gray-200 dark:bg-gray-800" />

          <button
            onClick={onClearSelection}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            title="Clear selection"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
