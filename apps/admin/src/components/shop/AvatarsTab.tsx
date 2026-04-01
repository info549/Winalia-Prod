'use client';

import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Eye, Star, Search } from 'lucide-react';
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from '@/components/common';
import { TableShell, TableHeader, TableHeadCell, TableBody, TableRow, TableCell } from '@/components/common/TableShell';
import { MobileCardList, MobileActionButton } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import type { ShopProduct } from '@/types';
import { AvatarModal } from './AvatarModal';
import { AvatarPreview } from './AvatarPreview';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { EnhancedAvatarsStats } from './EnhancedAvatarsStats';

interface AvatarsTabProps {
  avatars: ShopProduct[];
  avatarStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onSaveAvatar: (avatar: ShopProduct) => Promise<boolean>;
  onDeleteAvatar: (id: string) => Promise<boolean>;
  onToggleStatus: (id: string) => void;
  isSubmitting: boolean;
}

const RARITY_COLORS = {
  Epic: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  Legendary: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  Mythical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};

export function AvatarsTab({
  avatars,
  avatarStats,
  loading,
  error,
  onRefetch,
  onSaveAvatar,
  onDeleteAvatar,
  onToggleStatus,
  isSubmitting,
}: AvatarsTabProps) {
  const [rarityFilter, setRarityFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingAvatar, setEditingAvatar] = useState<ShopProduct | null>(null);
  const [previewAvatar, setPreviewAvatar] = useState<ShopProduct | null>(null);
  const [deleteAvatar, setDeleteAvatar] = useState<ShopProduct | null>(null);

  const handleCreate = () => {
    setEditingAvatar(null);
    setCreateModalOpen(true);
  };

  const handleEdit = (avatar: ShopProduct) => {
    setEditingAvatar(avatar);
    setCreateModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteAvatar) return;
    const success = await onDeleteAvatar(deleteAvatar.id);
    if (success) {
      setDeleteAvatar(null);
    }
  };

  const filteredAvatars = useMemo(() => {
    return avatars.filter(avatar => {
      const matchesRarity = rarityFilter === 'all' || avatar.rarity === rarityFilter;
      const matchesSearch = !searchQuery || 
        avatar.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRarity && matchesSearch;
    });
  }, [avatars, rarityFilter, searchQuery]);

  const mobileCards: MobileCardItem[] = filteredAvatars.map(avatar => ({
    id: avatar.id,
    primary: (
      <div className="flex items-center gap-3">
        {avatar.imageUrl ? (
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
            <img src={avatar.imageUrl} alt={avatar.title} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0">
            <Star className="w-5 h-5 text-text-color-muted" />
          </div>
        )}
        <div className="min-w-0">
          <p className="font-medium text-text-color truncate">{avatar.title}</p>
          <p className="text-xs text-text-color-muted truncate">{avatar.rarity || 'No rarity'}</p>
        </div>
      </div>
    ),
    badge: (
      <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${
        avatar.status === 'active'
          ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
      }`}>
        {avatar.status}
      </span>
    ),
    fields: [
      { label: 'Price', value: `${avatar.priceCoins.toLocaleString()} W-Coins` },
      { label: 'Sales', value: avatar.salesCount.toLocaleString() },
      { label: 'Rarity', value: avatar.rarity || '—' },
    ],
    actions: (
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPreviewAvatar(avatar)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
        >
          <Eye className="w-4 h-4" />
          Preview
        </button>
        <button
          onClick={() => handleEdit(avatar)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
        >
          <Pencil className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => setDeleteAvatar(avatar)}
          disabled={isSubmitting}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-error-200 text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors text-sm disabled:opacity-50"
        >
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      {error && <ErrorBanner message={error.message} onRetry={onRefetch} />}

      {/* Stats Grid */}
      {loading ? (
        <SkeletonStatGrid count={6} />
      ) : (
        <EnhancedAvatarsStats stats={avatarStats} />
      )}

      {/* Filters & Actions */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search avatars..."
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          {/* Rarity Filter */}
          <select
            value={rarityFilter}
            onChange={e => setRarityFilter(e.target.value)}
            className="rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
          >
            <option value="all">All Rarities</option>
            <option value="Epic">Epic</option>
            <option value="Legendary">Legendary</option>
            <option value="Mythical">Mythical</option>
          </select>
        </div>

        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Avatar
        </button>
      </div>

      {/* Desktop Table */}
      {loading ? (
        <SkeletonTable />
      ) : (
        <>
          <div className="hidden sm:block">
            <TableShell>
              <TableHeader>
                <TableHeadCell>Avatar</TableHeadCell>
                <TableHeadCell>Rarity</TableHeadCell>
                <TableHeadCell>Price</TableHeadCell>
                <TableHeadCell>Status</TableHeadCell>
                <TableHeadCell>Sales</TableHeadCell>
                <TableHeadCell className="text-right">Actions</TableHeadCell>
              </TableHeader>
              <TableBody>
                {filteredAvatars.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-sm text-text-color-secondary">
                      No avatars found. {searchQuery || rarityFilter !== 'all' ? 'Try adjusting your filters.' : 'Create your first avatar to get started.'}
                    </td>
                  </tr>
                ) : (
                  filteredAvatars.map(avatar => (
                    <TableRow key={avatar.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {avatar.imageUrl ? (
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
                              <img src={avatar.imageUrl} alt={avatar.title} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0">
                              <Star className="w-5 h-5 text-text-color-muted" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-text-color truncate">{avatar.title}</p>
                            <p className="text-xs text-text-color-muted truncate">{avatar.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {avatar.rarity ? (
                          <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${RARITY_COLORS[avatar.rarity as keyof typeof RARITY_COLORS] || 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                            {avatar.rarity}
                          </span>
                        ) : (
                          <span className="text-text-color-muted text-sm">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-text-color">{avatar.priceCoins.toLocaleString()} W-C</span>
                      </TableCell>
                      <TableCell>
                        <button
                          onClick={() => onToggleStatus(avatar.id)}
                          disabled={isSubmitting}
                          className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full transition-colors ${
                            avatar.status === 'active'
                              ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300 hover:bg-success-200'
                              : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200'
                          }`}
                        >
                          {avatar.status}
                        </button>
                      </TableCell>
                      <TableCell>
                        <span className="text-text-color">{avatar.salesCount.toLocaleString()}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setPreviewAvatar(avatar)}
                            className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                            title="Preview"
                          >
                            <Eye className="w-4 h-4 text-text-color-secondary" />
                          </button>
                          <button
                            onClick={() => handleEdit(avatar)}
                            className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4 text-text-color-secondary" />
                          </button>
                          <button
                            onClick={() => setDeleteAvatar(avatar)}
                            disabled={isSubmitting}
                            className="p-1.5 rounded hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-error-600" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </TableShell>
          </div>

          {/* Mobile Cards */}
          <MobileCardList items={mobileCards} />
        </>
      )}

      {/* Modals */}
      <AvatarModal
        isOpen={createModalOpen}
        onClose={() => {
          setCreateModalOpen(false);
          setEditingAvatar(null);
        }}
        onSave={onSaveAvatar}
        product={editingAvatar}
        isSubmitting={isSubmitting}
      />

      <AvatarPreview
        isOpen={!!previewAvatar}
        onClose={() => setPreviewAvatar(null)}
        product={previewAvatar}
        onEdit={() => {
          if (previewAvatar) {
            handleEdit(previewAvatar);
            setPreviewAvatar(null);
          }
        }}
      />

      <DeleteConfirmationModal
        isOpen={!!deleteAvatar}
        onClose={() => setDeleteAvatar(null)}
        onConfirm={handleDelete}
        itemName={deleteAvatar?.title || ''}
        itemType="Avatar"
        warningMessage={deleteAvatar?.salesCount ? `This avatar has ${deleteAvatar.salesCount} sales.` : undefined}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
