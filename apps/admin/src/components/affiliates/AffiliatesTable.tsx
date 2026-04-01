import React, { useMemo, useState } from 'react';
import { Search, Eye, Link as LinkIcon, Crown, Users, Check, Mail, Edit, Ban, Filter } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { VirtualTable } from '@/components/common/VirtualTable';
import { MobileCardList, MobileActionButton } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import { formatDate, formatCurrency, getStatusColor } from '@/lib/utils';
import { toast } from 'sonner';
import type { Affiliate } from '@/types';

interface AffiliatesTableProps {
  affiliates: Affiliate[];
  searchQuery: string;
  statusFilter: string;
  tierFilter: string;
  onSearchChange: (query: string) => void;
  onStatusFilterChange: (status: string) => void;
  onTierFilterChange: (tier: string) => void;
  onViewAffiliate: (affiliate: Affiliate) => void;
  onEmailAffiliate: (affiliate: Affiliate) => void;
  onEditAffiliate: (affiliate: Affiliate) => void;
  onSuspendAffiliate: (affiliate: Affiliate) => void;
  onToggleFilters: () => void;
}

const tierLabels: Record<string, string> = {
  small_creator: 'Small Creator',
  big_creator: 'Big Creator',
  esport_team: 'Esport Team',
};

const tierColors: Record<string, string> = {
  small_creator: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  big_creator: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
  esport_team: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
};

export function AffiliatesTable({
  affiliates,
  searchQuery,
  statusFilter,
  tierFilter,
  onSearchChange,
  onStatusFilterChange,
  onTierFilterChange,
  onViewAffiliate,
  onEmailAffiliate,
  onEditAffiliate,
  onSuspendAffiliate,
  onToggleFilters,
}: AffiliatesTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  // Memoize mobile card items for performance
  const mobileItems = useMemo(() => 
    affiliates.map((affiliate): MobileCardItem => ({
      id: affiliate.id,
      primary: (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center dark:bg-brand-500/20 flex-shrink-0">
            {affiliate.avatarUrl ? (
              <img src={affiliate.avatarUrl} alt={affiliate.username || ''} className="h-10 w-10 rounded-full" />
            ) : (
              <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
                {(affiliate.username || affiliate.affiliateCode).charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-medium text-gray-900 dark:text-white truncate">
                {affiliate.username || affiliate.affiliateCode}
              </p>
              {affiliate.tier === 'big_creator' && <Crown className="w-4 h-4 text-purple-500 flex-shrink-0" />}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{affiliate.affiliateCode}</p>
          </div>
        </div>
      ),
      badge: (
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(affiliate.status)}`}>
          {affiliate.status}
        </span>
      ),
      fields: [
        { label: 'Tier', value: tierLabels[affiliate.tier] },
        { label: 'Commission', value: `${affiliate.commissionRate}%` },
        { label: 'Created', value: formatDate(affiliate.createdAt) },
      ],
      actions: (
        <>
          <MobileActionButton onClick={() => onViewAffiliate(affiliate)} icon={<Eye className="w-4 h-4" />} label="View analytics" variant="primary">View</MobileActionButton>
          <MobileActionButton onClick={() => onEmailAffiliate(affiliate)} icon={<Mail className="w-4 h-4" />} label="Email affiliate" />
          <MobileActionButton onClick={() => onEditAffiliate(affiliate)} icon={<Edit className="w-4 h-4" />} label="Edit affiliate" />
          <MobileActionButton 
            onClick={() => {
              if (affiliate.customLink) {
                navigator.clipboard.writeText(affiliate.customLink);
                toast.success('Affiliate link copied to clipboard!');
                setCopiedId(affiliate.id);
                setTimeout(() => setCopiedId(null), 2000);
              } else {
                toast.error('No affiliate link available');
              }
            }} 
            icon={copiedId === affiliate.id ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />} 
            label={copiedId === affiliate.id ? "Copied!" : "Copy link"}
          />
        </>
      ),
    })),
    [affiliates, onViewAffiliate, onEmailAffiliate, onEditAffiliate, copiedId]
  );

  // Render function for virtual table rows
  const renderAffiliateRow = (affiliate: Affiliate) => (
    <div className="flex items-center border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 px-4">
      <div className="flex-1 py-3 flex items-center gap-3 min-w-[200px]">
        <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center dark:bg-brand-500/20">
          {affiliate.avatarUrl ? (
            <img src={affiliate.avatarUrl} alt={affiliate.username || ''} className="h-10 w-10 rounded-full" />
          ) : (
            <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
              {(affiliate.username || affiliate.affiliateCode).charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-gray-900 dark:text-white">
              {affiliate.username || affiliate.affiliateCode}
            </p>
            {affiliate.tier === 'big_creator' && <Crown className="w-4 h-4 text-purple-500" />}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{affiliate.affiliateCode}</p>
        </div>
      </div>
      <div className="w-32 py-3">
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${tierColors[affiliate.tier]}`}>
          {tierLabels[affiliate.tier]}
        </span>
      </div>
      <div className="w-24 py-3 text-gray-900 dark:text-white font-medium">
        {affiliate.commissionRate}%
      </div>
      <div className="w-24 py-3">
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(affiliate.status)}`}>
          {affiliate.status}
        </span>
      </div>
      <div className="w-32 py-3 text-gray-500 dark:text-gray-400">{formatDate(affiliate.createdAt)}</div>
      <div className="w-48 py-3">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onViewAffiliate(affiliate)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
            aria-label="View affiliate analytics"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEmailAffiliate(affiliate)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Email affiliate"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEditAffiliate(affiliate)}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Edit affiliate"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (affiliate.customLink) {
                navigator.clipboard.writeText(affiliate.customLink);
                toast.success('Affiliate link copied to clipboard!');
                setCopiedId(affiliate.id);
                setTimeout(() => setCopiedId(null), 2000);
              } else {
                toast.error('No affiliate link available');
              }
            }}
            className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ${
              copiedId === affiliate.id ? 'text-green-500' : 'text-gray-500 dark:text-gray-400'
            }`}
            aria-label="Copy affiliate link"
          >
            {copiedId === affiliate.id ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  // Filter options
  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' },
  ];

  const tierOptions = [
    { value: 'all', label: 'All Tiers' },
    { value: 'small_creator', label: 'Small Creator' },
    { value: 'big_creator', label: 'Big Creator' },
    { value: 'esport_team', label: 'Esport Team' },
  ];

  if (affiliates.length === 0) {
    return (
      <EmptyState
        illustration={Users}
        label="No affiliates found"
        description="No affiliates match your current filters"
      />
    );
  }

  return (
    <div className="rounded-2xl border border-border-color bg-surface overflow-hidden">
      {/* Filters */}
      <div className="p-4 border-b border-border-color space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search affiliates..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border-color bg-surface-hover text-text-color placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border-color bg-surface-hover text-text-color focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <select
            value={tierFilter}
            onChange={(e) => onTierFilterChange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border-color bg-surface-hover text-text-color focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            {tierOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <button
            onClick={onToggleFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-color bg-surface-hover text-text-color hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Advanced</span>
          </button>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden">
        <MobileCardList items={mobileItems} />
      </div>

      {/* Desktop View */}
      <div className="hidden lg:block">
        <div className="flex items-center px-4 py-3 border-b border-border-color bg-surface-hover">
          <div className="flex-1 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Affiliate
          </div>
          <div className="w-32 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Tier
          </div>
          <div className="w-24 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Commission
          </div>
          <div className="w-24 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Status
          </div>
          <div className="w-32 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Created
          </div>
          <div className="w-48 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Actions
          </div>
        </div>
        <VirtualTable<Affiliate>
          data={affiliates}
          renderRow={renderAffiliateRow}
          rowHeight={64}
          containerHeight={600}
        />
      </div>
    </div>
  );
}
