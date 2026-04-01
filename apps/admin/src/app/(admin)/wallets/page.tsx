"use client";

import React from "react";
import dynamic from "next/dynamic";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters, useWalletsData } from "@/hooks/data";
import { useWalletActions } from "@/hooks/actions";
import { useWalletModals } from "@/hooks/ui";
import {
  EnhancedWalletStats,
  WalletsTable,
  WalletFilterPanel,
} from "@/components/wallets";

// Lazy load modals
const AdjustBalanceModal = dynamic(
  () => import('@/components/common').then(mod => ({ default: mod.AdjustBalanceModal })),
  { ssr: false }
);

const WalletHistoryModal = dynamic(
  () => import('@/components/wallets').then(mod => ({ default: mod.WalletHistoryModal })),
  { ssr: false }
);

export default function WalletsPage() {
  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'wallets',
    {
      searchQuery: '',
    },
    { syncToUrl: true }
  );

  // Advanced filters state
  const [showFilters, setShowFilters] = React.useState(false);
  const [advancedFilters, setAdvancedFilters] = React.useState({
    minBalance: '',
    maxBalance: '',
    hasAdded: 'all',
    hasRemoved: 'all',
    sortBy: 'balance-high',
  });

  // Data and actions
  const { filteredWallets, selectedWallet, setSelectedWallet, dispatch, stats, loading, error, refetch } = useWalletsData({
    searchQuery: filters.searchQuery,
  });

  const { adjustBalance, isSubmitting, error: actionError } = useWalletActions({
    wallets: filteredWallets,
    dispatch,
  });

  // Modal management
  const { modals, handlers } = useWalletModals({
    selectedWallet,
    setSelectedWallet,
    adjustBalance,
  });

  const handleClearFilters = () => {
    setAdvancedFilters({
      minBalance: '',
      maxBalance: '',
      hasAdded: 'all',
      hasRemoved: 'all',
      sortBy: 'balance-high',
    });
  };

  return (
    <div className="space-y-8 fade-in">
      <PageHeader
        title="Wallets Management"
        description="Monitor user balances and manage W-Coins."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Wallets' },
        ]}
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={8} /> : <EnhancedWalletStats stats={stats} />}

      {loading ? (
        <SkeletonTable rows={5} columns={5} />
      ) : (
        <WalletsTable
          wallets={filteredWallets}
          searchQuery={filters.searchQuery}
          onSearchChange={(query) => updateFilter('searchQuery', query)}
          onViewWallet={handlers.handleViewWallet}
          onAddBalance={handlers.handleAddBalanceFromTable}
          onRemoveBalance={handlers.handleRemoveBalanceFromTable}
          onToggleFilters={() => setShowFilters(!showFilters)}
        />
      )}

      {/* Wallet History Modal */}
      {modals.walletHistory && selectedWallet && (
        <WalletHistoryModal
          wallet={selectedWallet}
          onClose={handlers.handleCloseWalletHistory}
          onAddBalance={handlers.handleAddBalanceFromHistory}
          onRemoveBalance={handlers.handleRemoveBalanceFromHistory}
        />
      )}

      {/* Adjust Balance Modal */}
      {modals.adjustBalance && selectedWallet && (
        <AdjustBalanceModal
          username={selectedWallet.username}
          currentBalance={selectedWallet.balance}
          action={modals.adjustAction}
          onClose={() => handlers.closeModal('adjustBalance')}
          onAdjust={handlers.handleAdjustSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Filter Panel */}
      <WalletFilterPanel
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={advancedFilters}
        onFilterChange={(key: string, value: string) => setAdvancedFilters({ ...advancedFilters, [key]: value })}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
}