"use client";

import React, { useState } from "react";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters } from "@/hooks/data";
import { useAffiliatesData } from "@/hooks/data/useAffiliatesData";
import { useAffiliateActions } from "@/hooks/actions/useAffiliateActions";
import { EnhancedAffiliateStatGrid } from "@/components/affiliates/EnhancedAffiliateStatGrid";
import { AffiliatesTable } from "@/components/affiliates/AffiliatesTable";
import { AffiliateFilterPanel } from "@/components/affiliates/AffiliateFilterPanel";
import { EditAffiliateModal } from "@/components/affiliates/EditAffiliateModal";
import dynamic from "next/dynamic";

// Lazy load modals
const AffiliateDetailsModal = dynamic(
  () => import('@/components/affiliates').then(mod => ({ default: mod.AffiliateDetailsModal })),
  { ssr: false }
);

const defaultFilterState = {
  search: '',
  status: 'all',
  tier: 'all',
};

export default function AffiliatesPage() {
  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'affiliates',
    defaultFilterState,
    { syncToUrl: true }
  );

  // Data and actions
  const { 
    filteredAffiliates, 
    selectedAffiliate, 
    setSelectedAffiliate, 
    dispatch, 
    getAffiliateAnalytics,
    stats, 
    loading, 
    error, 
    refetch 
  } = useAffiliatesData({
    searchQuery: filters.search,
    statusFilter: filters.status,
    tierFilter: filters.tier,
  });

  const { 
    updateStatus, 
    updateTier, 
    updateLink, 
    updateAffiliate,
    isSubmitting, 
    error: actionError 
  } = useAffiliateActions({
    affiliates: filteredAffiliates,
    dispatch,
  });

  // Modal state
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    tier: 'all',
    status: 'all',
    minClicks: '',
    minSignups: '',
    minRevenue: '',
    minCommissionRate: '',
    maxCommissionRate: '',
  });

  const handleViewAffiliate = (affiliate: any) => {
    setSelectedAffiliate(affiliate);
    setShowDetailsModal(true);
  };

  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedAffiliate(null);
  };

  const handleEmailAffiliate = (affiliate: any) => {
    window.location.href = `mailto:${affiliate.email || ''}`;
  };

  const handleEditAffiliate = (affiliate: any) => {
    setSelectedAffiliate(affiliate);
    setShowEditModal(true);
  };

  const handleSaveAffiliate = async (affiliateId: string, updates: any) => {
    const success = await updateAffiliate(affiliateId, updates);
    if (success) {
      setShowEditModal(false);
      setSelectedAffiliate(null);
    }
    return success;
  };

  const handleSuspendAffiliate = (affiliate: any) => {
    setSelectedAffiliate(affiliate);
    // TODO: Open suspend modal when created
    console.log('Suspend affiliate:', affiliate);
  };

  const handleClearFilters = () => {
    setAdvancedFilters({
      tier: 'all',
      status: 'all',
      minClicks: '',
      minSignups: '',
      minRevenue: '',
      minCommissionRate: '',
      maxCommissionRate: '',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Affiliates"
        description="Manage affiliate partners and track performance"
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={8} /> : <EnhancedAffiliateStatGrid stats={stats} />}

      {loading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <AffiliatesTable
          affiliates={filteredAffiliates}
          searchQuery={filters.search}
          statusFilter={filters.status}
          tierFilter={filters.tier}
          onSearchChange={(query) => updateFilter('search', query)}
          onStatusFilterChange={(status) => updateFilter('status', status)}
          onTierFilterChange={(tier) => updateFilter('tier', tier)}
          onViewAffiliate={handleViewAffiliate}
          onEmailAffiliate={handleEmailAffiliate}
          onEditAffiliate={handleEditAffiliate}
          onSuspendAffiliate={handleSuspendAffiliate}
          onToggleFilters={() => setShowFilters(true)}
        />
      )}

      {/* Filter Panel */}
      <AffiliateFilterPanel
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={advancedFilters}
        onFilterChange={(key, value) => setAdvancedFilters({ ...advancedFilters, [key]: value })}
        onClearFilters={handleClearFilters}
      />

      {/* Edit Affiliate Modal */}
      {showEditModal && selectedAffiliate && (
        <EditAffiliateModal
          affiliate={selectedAffiliate}
          onClose={() => {
            setShowEditModal(false);
            setSelectedAffiliate(null);
          }}
          onSave={handleSaveAffiliate}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Affiliate Details Modal */}
      {showDetailsModal && selectedAffiliate && (
        <AffiliateDetailsModal
          affiliate={selectedAffiliate}
          analytics={getAffiliateAnalytics(selectedAffiliate.id)}
          onClose={handleCloseDetailsModal}
          onUpdateStatus={updateStatus}
          onUpdateTier={updateTier}
          onUpdateLink={updateLink}
        />
      )}
    </div>
  );
}