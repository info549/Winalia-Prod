"use client";

import React from "react";
import dynamic from "next/dynamic";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters, useDisputesData } from "@/hooks/data";
import { defaultFilterState } from '@/config/features';
import { useDisputeActions } from "@/hooks/actions";
import {
  EnhancedDisputesStats,
  DisputesFilters,
  DisputesTable,
} from "@/components/disputes";

// Lazy load modal
const DisputeDetailModal = dynamic(
  () => import('@/components/disputes').then(mod => ({ default: mod.DisputeDetailModal })),
  { ssr: false }
);

export default function DisputesPage() {
  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'disputes',
    defaultFilterState,
    { syncToUrl: true }
  );

  // Data and actions
  const { filteredDisputes, selectedDispute, setSelectedDispute, dispatch, stats, loading, error, refetch } = useDisputesData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
  });

  const { forceVictory, updateStatus, isSubmitting, error: actionError } = useDisputeActions({
    disputes: filteredDisputes,
    dispatch,
  });

  // Handlers
  const handleForceVictory = async (playerId: string, playerUsername: string) => {
    if (!selectedDispute) return;
    const success = await forceVictory(selectedDispute.id, playerId, playerUsername);
    if (success) {
      setSelectedDispute(null);
    }
  };

  const handleStatusChange = async (status: string) => {
    if (!selectedDispute) return;
    const success = await updateStatus(selectedDispute.id, status as any);
    if (success) {
      setSelectedDispute(null);
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <PageHeader
        title="Disputes"
        description="Review and resolve match disputes."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Matches', href: '#' },
          { label: 'Disputes' },
        ]}
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={8} /> : <EnhancedDisputesStats stats={stats} />}

      {loading ? (
        <SkeletonTable rows={4} columns={6} />
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <DisputesFilters
              searchQuery={filters.searchQuery}
              statusFilter={filters.statusFilter}
              onSearchChange={(query) => updateFilter('searchQuery', query)}
              onStatusChange={(status) => updateFilter('statusFilter', status)}
            />
          </div>

          <DisputesTable
            disputes={filteredDisputes}
            searchQuery={filters.searchQuery}
            statusFilter={filters.statusFilter}
            onViewDispute={setSelectedDispute}
          />
        </div>
      )}

      {selectedDispute && (
        <DisputeDetailModal
          dispute={selectedDispute}
          onClose={() => setSelectedDispute(null)}
          onForceVictory={handleForceVictory}
          onStatusChange={handleStatusChange}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}