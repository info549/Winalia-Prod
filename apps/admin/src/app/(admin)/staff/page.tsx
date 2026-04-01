"use client";

import React, { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { UserPlus, Shield, Activity, Users, Mail } from "lucide-react";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { GridWrapper } from "@/components/common/GridWrapper";
import { usePersistentFilters, useStaffData } from "@/hooks/data";
import { defaultStaffFilterState } from '@/config/features';
import { useStaffActions } from "@/hooks/actions";
import {
  RoleBadge,
  EnhancedStaffStatCards,
  StaffRoleDistribution,
  StaffActivityMetrics,
  EnhancedStaffTable,
  StaffActivityTimeline,
  StaffLoginHistory,
  TeamGroupsPanel,
  PermissionTemplates,
  StaffInvitations,
} from "@/components/staff";
import { calculateEnhancedStaffStats, calculateActivityMetrics } from "@/lib/staff/staffStatsCalculations";

// Lazy load modals
const StaffDetailsModal = dynamic(
  () => import('@/components/staff').then(mod => ({ default: mod.StaffDetailsModal })),
  { ssr: false }
);

const StaffFormModal = dynamic(
  () => import('@/components/staff').then(mod => ({ default: mod.StaffFormModal })),
  { ssr: false }
);
import type { StaffMember, StaffRole } from "@/types";

const rolePermissions: Record<StaffRole, string[]> = {
  management: ['Full access to all pages', 'Manage all staff members', 'Access all admin functions'],
  admin: ['Access Matches pages only', 'View matches', 'Assign Win/Loss', 'Cancel matches'],
  moderator: ['Access Matches pages only', 'View matches', 'Interact in match chat only', 'Cannot assign win/loss or cancel'],
  journalist: ['Access Blog pages only', 'Create & edit own articles', 'Submit articles for review'],
};

export default function StaffPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'teams'>('overview');
  
  // Persistent filters
  const { filters, updateFilter } = usePersistentFilters('staff', defaultStaffFilterState, { syncToUrl: true });

  // Data and actions
  const { filteredStaff, selectedStaff, setSelectedStaff, dispatch, stats, staff, loading, error, refetch } = useStaffData({
    searchQuery: filters.searchQuery,
    roleFilter: filters.roleFilter,
  });

  const { addStaff, updateStaff, removeStaff, isSubmitting, error: actionError } = useStaffActions({
    staff,
    dispatch,
  });

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);

  // Calculate enhanced stats
  const enhancedStats = useMemo(() => {
    return calculateEnhancedStaffStats(staff);
  }, [staff]);

  const activityMetrics = useMemo(() => {
    return calculateActivityMetrics(staff);
  }, [staff]);

  // Handlers
  const handleAddStaff = async (data: { name: string; email: string; role: StaffRole }) => {
    const success = await addStaff(data);
    if (success) {
      setShowAddModal(false);
    }
    return success;
  };

  const handleEditStaff = async (data: { name: string; email: string; role: StaffRole }) => {
    if (!editingStaff) return false;
    const success = await updateStaff(editingStaff.id, data);
    if (success) {
      setShowEditModal(false);
      setEditingStaff(null);
    }
    return success;
  };

  const openEditModal = (staff: StaffMember) => {
    setEditingStaff(staff);
    setShowEditModal(true);
  };

  const handleBulkAction = (action: string, staffIds: string[]) => {
    console.log('Bulk action:', action, staffIds);
    // TODO: Implement bulk actions
  };

  return (
    <div className="space-y-8 fade-in">
      <PageHeader
        title="Staff Management"
        description="Manage admin panel staff members and their roles."
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Staff' },
        ]}
        actions={
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
          >
            <UserPlus className="w-4 h-4" /> Add Staff Member
          </button>
        }
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Shield className="w-4 h-4" />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'activity'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          Activity
        </button>
        <button
          onClick={() => setActiveTab('teams')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'teams'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          Teams
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {loading ? (
            <SkeletonStatGrid count={8} preset="wide" />
          ) : (
            <EnhancedStaffStatCards
              stats={enhancedStats.stats}
              trends={enhancedStats.trends}
              sparklines={enhancedStats.sparklines}
            />
          )}

          {/* Role Distribution and Activity Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StaffRoleDistribution stats={stats} />
            <StaffActivityMetrics metrics={activityMetrics} />
          </div>

          {/* Enhanced Table */}
          {loading ? (
            <SkeletonTable rows={4} columns={7} />
          ) : (
            <EnhancedStaffTable
              staff={filteredStaff}
              onViewStaff={setSelectedStaff}
              onEditStaff={openEditModal}
              onRemoveStaff={removeStaff}
              onBulkAction={handleBulkAction}
              showBulkActions={true}
            />
          )}
        </>
      )}

      {/* Activity Tab */}
      {activeTab === 'activity' && (
        <div className="space-y-6">
          <StaffActivityTimeline showFilters={true} />
          <StaffLoginHistory showFilters={true} />
        </div>
      )}

      {/* Teams Tab */}
      {activeTab === 'teams' && (
        <div className="space-y-6">
          <TeamGroupsPanel
            onCreateTeam={() => console.log('Create team')}
            onEditTeam={(team) => console.log('Edit team', team)}
            onDeleteTeam={(id) => console.log('Delete team', id)}
            onAddMember={(id) => console.log('Add member to team', id)}
          />
          <PermissionTemplates
            onCreateTemplate={() => console.log('Create template')}
            onEditTemplate={(template) => console.log('Edit template', template)}
            onDeleteTemplate={(id) => console.log('Delete template', id)}
            onApplyTemplate={(id) => console.log('Apply template', id)}
            onDuplicateTemplate={(id) => console.log('Duplicate template', id)}
          />
          <StaffInvitations
            onSendInvitation={() => console.log('Send invitation')}
            onResendInvitation={(id) => console.log('Resend invitation', id)}
            onRevokeInvitation={(id) => console.log('Revoke invitation', id)}
            onDeleteInvitation={(id) => console.log('Delete invitation', id)}
          />
        </div>
      )}

      {selectedStaff && (
        <StaffDetailsModal
          staff={selectedStaff}
          onClose={() => setSelectedStaff(null)}
        />
      )}

      {showAddModal && (
        <StaffFormModal
          mode="add"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddStaff}
          isSubmitting={isSubmitting}
        />
      )}

      {showEditModal && editingStaff && (
        <StaffFormModal
          mode="edit"
          staff={editingStaff}
          onClose={() => {
            setShowEditModal(false);
            setEditingStaff(null);
          }}
          onSubmit={handleEditStaff}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}