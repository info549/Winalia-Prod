"use client";

import React from "react";
import dynamic from "next/dynamic";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters, useMatchesData } from "@/hooks/data";
import { defaultFilterState } from '@/config/features';
import { useMatchActions } from "@/hooks/actions";
import {
  EnhancedMatchesStats,
  MatchesFilters,
  MatchesTable,
} from "@/components/matches";

// Lazy load modal
const MatchDetailModal = dynamic(
  () => import('@/components/matches').then(mod => ({ default: mod.MatchDetailModal })),
  { ssr: false }
);

export default function MatchesPage() {
  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'matches',
    defaultFilterState,
    { syncToUrl: true }
  );

  // Data and actions
  const { filteredMatches, selectedMatch, setSelectedMatch, stats, loading, error, refetch } = useMatchesData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
  });

  const { forceVictory, cancelMatch, resetResult, isSubmitting, error: actionError } = useMatchActions();

  // Handlers
  const handleForceVictory = async (playerId: string, playerUsername: string) => {
    if (!selectedMatch) return;
    const success = await forceVictory(selectedMatch.id, playerId, playerUsername);
    if (success) {
      setSelectedMatch(null);
    }
  };

  const handleCancelMatch = async () => {
    if (!selectedMatch) return;
    const success = await cancelMatch(selectedMatch.id);
    if (success) {
      setSelectedMatch(null);
    }
  };

  const handleResetResult = async () => {
    if (!selectedMatch) return;
    const success = await resetResult(selectedMatch.id);
    if (success) {
      setSelectedMatch(null);
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <PageHeader
        title="Matches"
        description="Monitor and manage all matches on the platform."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Gaming', href: '#' },
          { label: 'Matches' },
        ]}
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={8} /> : <EnhancedMatchesStats stats={stats} />}

      {loading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <MatchesFilters
              searchQuery={filters.searchQuery}
              statusFilter={filters.statusFilter}
              onSearchChange={(query) => updateFilter('searchQuery', query)}
              onStatusChange={(status) => updateFilter('statusFilter', status)}
            />
          </div>

          <MatchesTable
            matches={filteredMatches}
            searchQuery={filters.searchQuery}
            statusFilter={filters.statusFilter}
            onViewMatch={setSelectedMatch}
          />
        </div>
      )}

      {selectedMatch && (
        <MatchDetailModal
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
          onForceVictory={handleForceVictory}
          onCancelMatch={handleCancelMatch}
          onResetResult={handleResetResult}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}