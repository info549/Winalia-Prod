"use client";

import React from "react";
import dynamic from "next/dynamic";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters, useKycData } from "@/hooks/data";
import { defaultFilterState } from '@/config/features';
import { useKycActions } from "@/hooks/actions";
import {
  EnhancedKycStats,
  KycFilters,
  KycTable,
} from "@/components/kyc";

// Lazy load modal
const KycReviewModal = dynamic(
  () => import('@/components/kyc').then(mod => ({ default: mod.KycReviewModal })),
  { ssr: false }
);

export default function KYCPage() {
  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'kyc',
    { ...defaultFilterState, levelFilter: 'all' },
    { syncToUrl: true }
  );

  // Data and actions
  const { filteredKYC, selectedKYC, setSelectedKYC, dispatch, stats, loading, error, refetch } = useKycData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
  });

  const { approveKYC, rejectKYC, updateStatus, isSubmitting, error: actionError } = useKycActions({
    kycSubmissions: filteredKYC,
    dispatch,
  });

  // Handlers
  const handleApprove = async () => {
    if (!selectedKYC) return;
    const success = await approveKYC(selectedKYC.id);
    if (success) {
      setSelectedKYC(null);
    }
  };

  const handleReject = async (reason: string) => {
    if (!selectedKYC) return;
    const success = await rejectKYC(selectedKYC.id, reason);
    if (success) {
      setSelectedKYC(null);
    }
  };

  const handleStatusChange = async (status: string) => {
    if (!selectedKYC) return;
    const success = await updateStatus(selectedKYC.id, status as any);
    if (success) {
      setSelectedKYC(null);
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <PageHeader
        title="KYC Verification"
        description="Review and verify user identity documents."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Compliance', href: '#' },
          { label: 'KYC' },
        ]}
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={8} /> : <EnhancedKycStats stats={stats} />}

      {loading ? (
        <SkeletonTable rows={4} columns={6} />
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <KycFilters
              searchQuery={filters.searchQuery}
              statusFilter={filters.statusFilter}
              levelFilter={filters.levelFilter}
              onSearchChange={(query) => updateFilter('searchQuery', query)}
              onStatusChange={(status) => updateFilter('statusFilter', status)}
              onLevelChange={(level) => updateFilter('levelFilter', level)}
            />
          </div>

          <KycTable
            submissions={filteredKYC}
            searchQuery={filters.searchQuery}
            statusFilter={filters.statusFilter}
            onViewSubmission={setSelectedKYC}
          />
        </div>
      )}

      {/* Review Modal */}
      {selectedKYC && (
        <KycReviewModal
          submission={selectedKYC}
          onClose={() => setSelectedKYC(null)}
          onApprove={handleApprove}
          onReject={handleReject}
          onStatusChange={handleStatusChange}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}