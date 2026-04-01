"use client";

import React from "react";
import { Wallet, Copy, Info } from "lucide-react";
import { defaultFilterState, FILTER_ALL } from '@/config/features';
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters, useWithdrawalsData } from "@/hooks/data";
import { useTransactionActions } from "@/hooks/actions";
import {
  TransactionFilters,
  TransactionTable,
  TransactionModal,
  FeeBreakdownCard,
  type TransactionColumn,
  type TransactionModalConfig,
} from "@/components/transactions";
import { EnhancedWithdrawalStats } from "@/components/withdrawals";
import { formatDateTime, getStatusColor, truncateAddress } from "@/lib/utils";
import { calculateWithdrawalFee, getFeeConfig } from "@/lib/finance";
import { useToast } from "@/lib/toast";
import type { Withdrawal } from "@/types";

export default function WithdrawalsPage() {
  const { addToast } = useToast();

  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'withdrawals',
    defaultFilterState,
    { syncToUrl: true }
  );

  // Data and actions
  const { filteredTransactions, selectedTransaction, setSelectedTransaction, dispatch, stats, loading, error, refetch } = useWithdrawalsData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
  });

  const { approveTransaction, rejectTransaction, isSubmitting, error: actionError } = useTransactionActions({
    type: 'withdrawal',
    transactions: filteredTransactions,
    dispatch,
    buildRollback: (snapshot) => ({ type: 'ROLLBACK' as const, withdrawals: snapshot }),
  });

  // Copy to clipboard helper
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    addToast({ type: 'success', title: 'Copied', message: `${label} copied to clipboard` });
  };

  // Table columns configuration
  const columns: TransactionColumn<Withdrawal>[] = [
    {
      key: 'user',
      label: 'User',
      render: (withdrawal) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{withdrawal.username}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{withdrawal.displayName}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      label: 'Amount (€)',
      render: (withdrawal) => (
        <span className="font-medium text-gray-900 dark:text-white">
          €{withdrawal.amount.toFixed(2)}
        </span>
      ),
    },
    {
      key: 'method',
      label: 'Method',
      render: (withdrawal) => <span className="text-gray-700 dark:text-gray-300">{withdrawal.paymentMethod}</span>,
    },
    {
      key: 'destination',
      label: 'Destination',
      render: (withdrawal) => (
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
            {truncateAddress(withdrawal.destinationAddress)}
          </span>
          <button
            onClick={() => copyToClipboard(withdrawal.destinationAddress, 'Address')}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Copy address"
          >
            <Copy className="w-3 h-3 text-gray-400 dark:text-gray-500" />
          </button>
        </div>
      ),
    },
    {
      key: 'fee',
      label: 'Fee',
      render: (withdrawal) => {
        const feeConfig = getFeeConfig(withdrawal.paymentMethod);
        return (
          <span className="text-sm text-gray-600 dark:text-gray-400">
            €{feeConfig.flat} + {feeConfig.percent}%
          </span>
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (withdrawal) => (
        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(withdrawal.status)}`}>
          {withdrawal.status}
        </span>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      render: (withdrawal) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">{formatDateTime(withdrawal.createdAt)}</span>
      ),
    },
  ];

  // Modal configuration
  const modalConfig: TransactionModalConfig = {
    title: 'Withdrawal Details',
    statusLabel: 'Status',
    approveButtonText: 'Approve Withdrawal',
    rejectButtonText: 'Reject Withdrawal',
    noteLabel: 'Admin Note',
    notePlaceholder: 'Add a note about this withdrawal...',
  };

  // Handlers
  const handleApprove = async (note: string) => {
    if (!selectedTransaction) return;
    const success = await approveTransaction(selectedTransaction.id, note);
    if (success) {
      setSelectedTransaction(null);
    }
  };

  const handleReject = async (note: string) => {
    if (!selectedTransaction) return;
    const success = await rejectTransaction(selectedTransaction.id, note);
    if (success) {
      setSelectedTransaction(null);
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <PageHeader
        title="Withdrawals"
        description="Process user withdrawal requests."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Transactions', href: '#' },
          { label: 'Withdrawals' },
        ]}
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {/* Stats */}
      {loading ? (
        <SkeletonStatGrid count={8} />
      ) : (
        <EnhancedWithdrawalStats stats={stats} />
      )}

      {/* Table */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <TransactionFilters
            searchQuery={filters.searchQuery}
            statusFilter={filters.statusFilter}
            onSearchChange={(query) => updateFilter('searchQuery', query)}
            onStatusChange={(status) => updateFilter('statusFilter', status)}
            searchPlaceholder="Search withdrawals..."
          />
        </div>

        {loading ? (
          <SkeletonTable rows={4} columns={5} showToolbar={false} />
        ) : (
          <TransactionTable
            transactions={filteredTransactions}
            columns={columns}
            onViewTransaction={setSelectedTransaction}
            emptyStateConfig={{
              icon: Wallet,
              label: 'No withdrawals found',
              description: filters.searchQuery || filters.statusFilter !== FILTER_ALL
                ? 'No withdrawals match your current filters.'
                : 'No withdrawals have been requested yet.',
            }}
          />
        )}
      </div>

      {/* Transaction Modal */}
      {selectedTransaction && (
        <TransactionModal
          transaction={selectedTransaction}
          config={modalConfig}
          onClose={() => setSelectedTransaction(null)}
          onApprove={handleApprove}
          onReject={handleReject}
          isSubmitting={isSubmitting}
          renderDetails={(withdrawal) => (
            <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">User</p>
                <p className="font-medium text-gray-900 dark:text-white">{withdrawal.username}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Amount Requested</p>
                <p className="font-medium text-gray-900 dark:text-white">€{withdrawal.amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Payment Method</p>
                <p className="font-medium text-gray-900 dark:text-white">{withdrawal.paymentMethod}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Submitted</p>
                <p className="text-sm text-gray-900 dark:text-white">{formatDateTime(withdrawal.createdAt)}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Destination Address</p>
                <div className="flex items-center gap-2 p-2 rounded bg-gray-100 dark:bg-gray-700">
                  <p className="font-mono text-sm text-gray-900 dark:text-white flex-1 break-all">
                    {withdrawal.destinationAddress}
                  </p>
                  <button
                    onClick={() => copyToClipboard(withdrawal.destinationAddress, 'Address')}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                    aria-label="Copy address"
                  >
                    <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>
              {withdrawal.paymentDetails && (
                <div className="col-span-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Payment Details</p>
                  <p className="text-sm text-gray-900 dark:text-white">{withdrawal.paymentDetails}</p>
                </div>
              )}
            </div>
          )}
          renderExtraContent={(withdrawal) => (
            <FeeBreakdownCard
              amount={withdrawal.amount}
              feeBreakdown={calculateWithdrawalFee(withdrawal.amount, withdrawal.paymentMethod)}
            />
          )}
        />
      )}
    </div>
  );
}