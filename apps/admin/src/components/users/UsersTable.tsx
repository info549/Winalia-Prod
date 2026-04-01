import React, { useMemo, useState } from 'react';
import { Search, Eye, Mail, Ban, Crown, Users as UsersIcon, Filter, Download, ArrowUpDown } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { VirtualTable } from '@/components/common/VirtualTable';
import { MobileCardList, MobileActionButton } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import { formatDate, getStatusColor } from '@/lib/utils';
import { userStatusOptions } from '@/config/features';
import { FilterPanel } from './FilterPanel';
import { BulkActionsBar } from './BulkActionsBar';
import type { User } from '@/types';

interface UsersTableProps {
  users: User[];
  searchQuery: string;
  statusFilter: string;
  onSearchChange: (query: string) => void;
  onStatusFilterChange: (status: string) => void;
  onViewUser: (user: User) => void;
  onEmailUser: (user: User) => void;
  onBanUser: (user: User) => void;
}

export function UsersTable({
  users,
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusFilterChange,
  onViewUser,
  onEmailUser,
  onBanUser,
}: UsersTableProps) {
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    premiumTier: 'all',
    region: 'all',
    platform: 'all',
  });
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  // Apply advanced filters
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      if (advancedFilters.premiumTier !== 'all' && user.premiumTier !== advancedFilters.premiumTier) return false;
      if (advancedFilters.region !== 'all' && user.region !== advancedFilters.region) return false;
      if (advancedFilters.platform !== 'all' && user.platform !== advancedFilters.platform) return false;
      return true;
    });
  }, [users, advancedFilters]);

  // Apply sorting
  const sortedUsers = useMemo(() => {
    if (!sortConfig) return filteredUsers;
    
    return [...filteredUsers].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof User];
      const bValue = b[sortConfig.key as keyof User];
      
      if (aValue === undefined || bValue === undefined) return 0;
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredUsers, sortConfig]);

  const handleSort = (key: string) => {
    setSortConfig(current => {
      if (!current || current.key !== key) {
        return { key, direction: 'asc' };
      }
      if (current.direction === 'asc') {
        return { key, direction: 'desc' };
      }
      return null;
    });
  };

  const handleSelectAll = () => {
    if (selectedUsers.size === sortedUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(sortedUsers.map(u => u.id)));
    }
  };

  const handleSelectUser = (userId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const handleClearFilters = () => {
    setAdvancedFilters({
      premiumTier: 'all',
      region: 'all',
      platform: 'all',
    });
  };

  const handleBulkExport = () => {
    console.log('Exporting', selectedUsers.size, 'users');
    // TODO: Implement export functionality
  };

  const handleBulkBan = () => {
    console.log('Banning', selectedUsers.size, 'users');
    // TODO: Implement bulk ban
  };

  const handleBulkEmail = () => {
    console.log('Emailing', selectedUsers.size, 'users');
    // TODO: Implement bulk email
  };

  const handleBulkGrantPremium = () => {
    console.log('Granting premium to', selectedUsers.size, 'users');
    // TODO: Implement bulk premium grant
  };

  const handleBulkVerifyKYC = () => {
    console.log('Verifying KYC for', selectedUsers.size, 'users');
    // TODO: Implement bulk KYC verification
  };

  // Memoize mobile card items for performance
  const mobileItems = useMemo(() => 
    sortedUsers.map((user): MobileCardItem => ({
      id: user.id,
      primary: (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center dark:bg-brand-500/20 flex-shrink-0">
            <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
              {user.username.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-medium text-gray-900 dark:text-white truncate">{user.username}</p>
              {user.premiumTier === 'premium' && <Crown className="w-4 h-4 text-warning-500 flex-shrink-0" />}
              {user.premiumTier === 'plus' && <Crown className="w-4 h-4 text-brand-500 flex-shrink-0" />}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
          </div>
        </div>
      ),
      badge: (
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(user.status)}`}>
          {user.status}
        </span>
      ),
      fields: [
        { label: 'Balance', value: `${user.balance.toFixed(2)} W` },
        { label: 'Premium', value: user.premiumTier },
        { label: 'Region', value: user.region || '-' },
        { label: 'Platform', value: user.platform || '-' },
        { label: 'Matches', value: `${user.totalMatches} (${user.winRate}% WR)` },
        { label: 'Joined', value: formatDate(user.createdAt) },
      ],
      actions: (
        <>
          <MobileActionButton onClick={() => onViewUser(user)} icon={<Eye className="w-4 h-4" />} label="View user" variant="primary">View</MobileActionButton>
          <MobileActionButton onClick={() => onEmailUser(user)} icon={<Mail className="w-4 h-4" />} label="Email user" />
          <MobileActionButton onClick={() => onBanUser(user)} icon={<Ban className="w-4 h-4" />} label="Ban user" variant="danger" />
        </>
      ),
    })),
    [sortedUsers, onViewUser, onEmailUser, onBanUser]
  );

  // Render function for virtual table rows
  const renderUserRow = (user: User) => {
    const isSelected = selectedUsers.has(user.id);
    
    return (
    <div className={`flex items-center border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 px-4 ${isSelected ? 'bg-brand-50/50 dark:bg-brand-500/5' : ''}`}>
      <div className="w-12 py-3 flex items-center justify-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => handleSelectUser(user.id)}
          className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
        />
      </div>
      <div className="flex-1 py-3 flex items-center gap-3 min-w-[200px]">
        <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center dark:bg-brand-500/20">
          <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
            {user.username.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-gray-900 dark:text-white">{user.username}</p>
            {user.premiumTier === 'premium' && <Crown className="w-4 h-4 text-warning-500" />}
            {user.premiumTier === 'plus' && <Crown className="w-4 h-4 text-brand-500" />}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
        </div>
      </div>
      <div className="w-24 py-3">
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(user.status)}`}>
          {user.status}
        </span>
      </div>
      <div className="w-28 py-3">
        <span
          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
            user.premiumTier === 'premium'
              ? 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400'
              : user.premiumTier === 'plus'
              ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
          }`}
        >
          {user.premiumTier}
        </span>
      </div>
      <div className="w-32 py-3 font-medium text-gray-900 dark:text-white">
        {user.balance.toFixed(2)} W
      </div>
      <div className="w-24 py-3 text-gray-900 dark:text-white">{user.region || '-'}</div>
      <div className="w-28 py-3 text-gray-900 dark:text-white">{user.platform || '-'}</div>
      <div className="w-20 py-3 text-gray-900 dark:text-white">{user.totalMatches}</div>
      <div className="w-20 py-3 text-gray-900 dark:text-white">{user.winRate}%</div>
      <div className="w-32 py-3 text-gray-500 dark:text-gray-400">{formatDate(user.createdAt)}</div>
      <div className="w-36 py-3">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onViewUser(user)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
            aria-label="View user details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEmailUser(user)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Send email to user"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button
            onClick={() => onBanUser(user)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-error-500"
            aria-label="Ban user"
          >
            <Ban className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
    );
  };

  return (
    <>
      <BulkActionsBar
        selectedCount={selectedUsers.size}
        onExport={handleBulkExport}
        onBan={handleBulkBan}
        onEmail={handleBulkEmail}
        onGrantPremium={handleBulkGrantPremium}
        onVerifyKYC={handleBulkVerifyKYC}
        onClearSelection={() => setSelectedUsers(new Set())}
      />

      <FilterPanel
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={advancedFilters}
        onFilterChange={(key, value) => setAdvancedFilters({ ...advancedFilters, [key]: value })}
        onClearFilters={handleClearFilters}
      />

      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 dark:border-gray-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search users..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-transparent pl-10 pr-4 text-sm dark:border-gray-800 dark:text-white sm:w-64"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <select
          className="h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          {userStatusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Mobile card view */}
      <MobileCardList
        items={mobileItems}
        emptyState={
          <EmptyState
            illustration={UsersIcon}
            label="No users found"
            description={
              searchQuery || statusFilter !== 'all'
                ? "No users match your current filters."
                : "No users have been registered yet."
            }
          />
        }
      />

      {/* Desktop table view with virtual scrolling */}
      <div className="hidden sm:block">
        {users.length === 0 ? (
          <div className="p-8">
            <EmptyState
              illustration={UsersIcon}
              label="No users found"
              description={
                searchQuery || statusFilter !== 'all'
                  ? "No users match your current filters. Try adjusting your search or filter criteria."
                  : "No users have been registered yet."
              }
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[1200px]">
              {/* Table header */}
              <div className="flex items-center border-b border-gray-200 dark:border-gray-800 px-4 py-3 bg-gray-50 dark:bg-gray-800/50">
                <div className="w-12 flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={selectedUsers.size === sortedUsers.length && sortedUsers.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                  />
                </div>
                <div className="flex-1 text-left text-sm font-medium text-gray-500 dark:text-gray-400 min-w-[200px]">User</div>
                <div className="w-24 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Status</div>
                <div className="w-28 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Premium</div>
                <div className="w-32 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Balance</div>
                <div className="w-24 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Region</div>
                <div className="w-28 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Platform</div>
                <div className="w-20 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Matches</div>
                <div className="w-20 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Win Rate</div>
                <div className="w-32 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Joined</div>
                <div className="w-36 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</div>
              </div>
              
              {/* Virtual scrolling table body */}
              <VirtualTable
                data={sortedUsers}
                rowHeight={60}
                renderRow={renderUserRow}
                containerHeight={600}
              />
            </div>
          </div>
        )}
      </div>

      {/* Advanced Filters Toggle */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
        >
          <Filter className="w-4 h-4" />
          Advanced Filters
          {Object.values(advancedFilters).filter(v => v !== 'all').length > 0 && (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-500 text-white text-xs font-bold">
              {Object.values(advancedFilters).filter(v => v !== 'all').length}
            </span>
          )}
        </button>
        <button
          onClick={handleBulkExport}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
        >
          <Download className="w-4 h-4" />
          Export All
        </button>
      </div>
    </div>
    </>
  );
}
