"use client";

import React, { useState } from "react";
import { Wallet, Shield, SlidersHorizontal } from "lucide-react";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { defaultFilterState, transactionStatusOptions, FILTER_ALL } from '@/config/features';
import { DrawerShell } from "@/components/common/DrawerShell";
import { usePersistentFilters, useDepositsData } from "@/hooks/data";
import {
  TransactionFilters,
  TransactionTable,
  type TransactionColumn,
} from "@/components/transactions";
import { EnhancedDepositStats, DepositDetailsModal } from "@/components/deposits";
import { formatDateTime, getStatusColor } from "@/lib/utils";
import type { ManualDeposit } from "@/types";

export default function DepositsPage() {
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'deposits',
    defaultFilterState,
    { syncToUrl: true }
  );

  // Data
  const { filteredTransactions, selectedTransaction, setSelectedTransaction, stats, loading, error, refetch } = useDepositsData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
  });

  // Table columns configuration
  const columns: TransactionColumn<ManualDeposit>[] = [
    {
      key: 'user',
      label: 'User',
      render: (deposit) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{deposit.username}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{deposit.displayName}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      label: 'Amount (€)',
      render: (deposit) => (
        <span className="font-medium text-gray-900 dark:text-white">
          €{deposit.amount.toFixed(2)}
        </span>
      ),
    },
    {
      key: 'wCoins',
      label: 'W-Coins',
      render: (deposit) => (
        <span className="font-medium text-brand-600 dark:text-brand-400">
          {deposit.amount.toFixed(2)} W
        </span>
      ),
    },
    {
      key: 'method',
      label: 'Method',
      render: (deposit) => <span className="text-gray-700 dark:text-gray-300">{deposit.paymentMethod}</span>,
    },
    {
      key: 'reference',
      label: 'Reference',
      render: (deposit) => (
        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
          {deposit.transactionRef}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (deposit) => (
        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(deposit.status)}`}>
          {deposit.status}
        </span>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      render: (deposit) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">{formatDateTime(deposit.createdAt)}</span>
      ),
    },
  ];


  return (
    <div className="space-y-6 fade-in">
      <PageHeader
        title="Deposit Transactions"
        description="Monitor and track automatic payment gateway deposits."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Transactions', href: '#' },
          { label: 'Deposits' },
        ]}
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}

      {/* Stats */}
      {loading ? (
        <SkeletonStatGrid count={8} />
      ) : (
        <EnhancedDepositStats stats={stats} />
      )}

      {/* Table */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        {/* Mobile: filter trigger button */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 sm:hidden">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredTransactions.length} deposit{filteredTransactions.length !== 1 ? 's' : ''}
            {filters.statusFilter !== 'all' && ` · ${filters.statusFilter}`}
          </p>
          <button
            onClick={() => setFilterDrawerOpen(true)}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Desktop: inline filters */}
        <div className="hidden sm:block p-4 border-b border-gray-200 dark:border-gray-800">
          <TransactionFilters
            searchQuery={filters.searchQuery}
            statusFilter={filters.statusFilter}
            onSearchChange={(query) => updateFilter('searchQuery', query)}
            onStatusChange={(status) => updateFilter('statusFilter', status)}
            searchPlaceholder="Search deposits..."
          />
        </div>

        {/* Mobile: filter drawer */}
        <DrawerShell
          isOpen={filterDrawerOpen}
          onClose={() => setFilterDrawerOpen(false)}
          title="Filter Deposits"
          footer={
            <>
              <button
                onClick={() => {
                  updateFilter('searchQuery', '');
                  updateFilter('statusFilter', FILTER_ALL);
                }}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 min-h-[44px]"
              >
                Reset
              </button>
              <button
                onClick={() => setFilterDrawerOpen(false)}
                className="flex-1 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 min-h-[44px]"
              >
                Apply
              </button>
            </>
          }
        >
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Search
              </label>
              <input
                type="text"
                placeholder="Search deposits..."
                className="w-full h-11 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
                value={filters.searchQuery}
                onChange={(e) => updateFilter('searchQuery', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Status
              </label>
              <select
                className="w-full h-11 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
                value={filters.statusFilter}
                onChange={(e) => updateFilter('statusFilter', e.target.value)}
              >
                {transactionStatusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </DrawerShell>

        {loading ? (
          <SkeletonTable rows={4} columns={5} showToolbar={false} />
        ) : (
          <TransactionTable
            transactions={filteredTransactions}
            columns={columns}
            onViewTransaction={setSelectedTransaction}
            emptyStateConfig={{
              icon: Wallet,
              label: 'No deposits found',
              description: filters.searchQuery || filters.statusFilter !== FILTER_ALL
                ? 'No deposits match your current filters.'
                : 'No deposits have been submitted yet.',
            }}
          />
        )}
      </div>

      {/* Deposit Details Modal */}
      <DepositDetailsModal
        deposit={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
}