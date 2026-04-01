"use client";

import React from "react";
import dynamic from "next/dynamic";
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable, SkeletonModal } from "@/components/common";
import { usePersistentFilters, useUsersData } from "@/hooks/data";
import { defaultUserFilterState } from '@/config/features';
import { useUserActions } from "@/hooks/actions";
import { useUserModals } from "@/hooks/ui";
import {
  EnhancedUsersStatGrid,
  UsersTable,
} from "@/components/users";

// Lazy load modals
const UserDetailsModal = dynamic(
  () => import('@/components/users').then(mod => ({ default: mod.UserDetailsModal })),
  { ssr: false, loading: () => <SkeletonModal /> }
);

const BanUserModal = dynamic(
  () => import('@/components/users').then(mod => ({ default: mod.BanUserModal })),
  { ssr: false }
);

const AdjustWCoinsModal = dynamic(
  () => import('@/components/users').then(mod => ({ default: mod.AdjustWCoinsModal })),
  { ssr: false }
);

const EditUserModal = dynamic(
  () => import('@/components/users').then(mod => ({ default: mod.EditUserModal })),
  { ssr: false }
);

const PremiumModal = dynamic(
  () => import('@/components/users').then(mod => ({ default: mod.PremiumModal })),
  { ssr: false }
);

export default function UsersPage() {
  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'users',
    defaultUserFilterState,
    { syncToUrl: true }
  );

  // Data and actions
  const { filteredUsers, selectedUser, setSelectedUser, dispatch, getUserHistory, stats, loading, error, refetch } = useUsersData({
    searchQuery: filters.search,
    statusFilter: filters.status,
  });

  const { banUser, unbanUser, updatePremium, adjustWCoins, editUser, isSubmitting, error: actionError } = useUserActions({
    users: filteredUsers,
    dispatch,
  });

  // Modal management
  const { modals, handlers } = useUserModals({
    selectedUser,
    setSelectedUser,
    banUser,
    unbanUser,
    updatePremium,
    adjustWCoins,
    editUser,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage user accounts, permissions, and activity"
      />

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={8} /> : <EnhancedUsersStatGrid stats={stats} />}

      {loading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <UsersTable
          users={filteredUsers}
          searchQuery={filters.search}
          statusFilter={filters.status}
          onSearchChange={(query) => updateFilter('search', query)}
          onStatusFilterChange={(status) => updateFilter('status', status)}
          onViewUser={handlers.handleViewUser}
          onEmailUser={(user) => {
            setSelectedUser(user);
            window.location.href = `mailto:${user.email}`;
          }}
          onBanUser={(user) => {
            setSelectedUser(user);
            handlers.handleBan();
          }}
        />
      )}

      {/* User Details Modal */}
      {modals.userDetail && selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          userHistory={getUserHistory(selectedUser.id)}
          onClose={handlers.handleCloseUserDetail}
          onEdit={handlers.handleEdit}
          onAddWCoins={handlers.handleAddWCoins}
          onRemoveWCoins={handlers.handleRemoveWCoins}
          onBan={handlers.handleBan}
          onUnban={handlers.handleUnban}
          onGrantPremium={handlers.handleGrantPremium}
          onRemovePremium={handlers.handleRemovePremium}
        />
      )}

      {/* Ban User Modal */}
      {modals.ban && selectedUser && (
        <BanUserModal
          user={selectedUser}
          onClose={() => handlers.closeModal('ban')}
          onBan={handlers.handleBanSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {/* W-Coins Modal */}
      {modals.wCoins && selectedUser && (
        <AdjustWCoinsModal
          user={selectedUser}
          action={modals.wCoinsAction}
          onClose={() => handlers.closeModal('wCoins')}
          onAdjust={handlers.handleWCoinsSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Edit User Modal */}
      {modals.edit && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => handlers.closeModal('edit')}
          onEdit={handlers.handleEditSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Premium Modal */}
      {modals.premium && selectedUser && (
        <PremiumModal
          user={selectedUser}
          action={modals.premiumAction}
          onClose={() => handlers.closeModal('premium')}
          onUpdatePremium={handlers.handlePremiumSubmit}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}