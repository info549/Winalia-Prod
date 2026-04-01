'use client';

import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Eye, Zap, Search } from 'lucide-react';
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from '@/components/common';
import { TableShell, TableHeader, TableHeadCell, TableBody, TableRow, TableCell } from '@/components/common/TableShell';
import { MobileCardList } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import type { ShopProduct } from '@/types';
import { BoostModal } from './BoostModal';
import { BoostPreview } from './BoostPreview';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { EnhancedBoostsStats } from './EnhancedBoostsStats';

interface BoostsTabProps {
  boosts: ShopProduct[];
  boostStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onSaveBoost: (boost: ShopProduct) => Promise<boolean>;
  onDeleteBoost: (id: string) => Promise<boolean>;
  onToggleStatus: (id: string) => void;
  isSubmitting: boolean;
}

export function BoostsTab({
  boosts,
  boostStats,
  loading,
  error,
  onRefetch,
  onSaveBoost,
  onDeleteBoost,
  onToggleStatus,
  isSubmitting,
}: BoostsTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingBoost, setEditingBoost] = useState<ShopProduct | null>(null);
  const [previewBoost, setPreviewBoost] = useState<ShopProduct | null>(null);
  const [deleteBoost, setDeleteBoost] = useState<ShopProduct | null>(null);

  const handleCreate = () => {
    setEditingBoost(null);
    setCreateModalOpen(true);
  };

  const handleEdit = (boost: ShopProduct) => {
    setEditingBoost(boost);
    setCreateModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteBoost) return;
    const success = await onDeleteBoost(deleteBoost.id);
    if (success) {
      setDeleteBoost(null);
    }
  };

  const filteredBoosts = useMemo(() => {
    return boosts.filter(boost => {
      const matchesSearch = !searchQuery || 
        boost.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        boost.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [boosts, searchQuery]);

  const mobileCards: MobileCardItem[] = filteredBoosts.map(boost => ({
    id: boost.id,
    primary: (
      <div className="flex items-center gap-3">
        {boost.imageUrl ? (
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
            <img src={boost.imageUrl} alt={boost.title} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
        )}
        <div className="min-w-0">
          <p className="font-medium text-text-color truncate">{boost.title}</p>
          <p className="text-xs text-text-color-muted truncate">{boost.description || 'Gameplay Boost'}</p>
        </div>
      </div>
    ),
    badge: (
      <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${
        boost.status === 'active'
          ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
      }`}>
        {boost.status}
      </span>
    ),
    fields: [
      { label: 'Price', value: `${boost.priceCoins.toLocaleString()} W-Coins` },
      { label: 'Sales', value: boost.salesCount.toLocaleString() },
      { label: 'Revenue', value: `${(boost.salesCount * boost.priceCoins).toLocaleString()} W-C` },
    ],
    actions: (
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPreviewBoost(boost)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
        >
          <Eye className="w-4 h-4" />
          Preview
        </button>
        <button
          onClick={() => handleEdit(boost)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
        >
          <Pencil className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => setDeleteBoost(boost)}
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
        <EnhancedBoostsStats stats={boostStats} />
      )}

      {/* Filters & Actions */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 sm:max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search boosts..."
            className="w-full pl-10 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
          />
        </div>

        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Boost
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
                <TableHeadCell>Boost</TableHeadCell>
                <TableHeadCell>Description</TableHeadCell>
                <TableHeadCell>Price</TableHeadCell>
                <TableHeadCell>Status</TableHeadCell>
                <TableHeadCell>Sales</TableHeadCell>
                <TableHeadCell>Revenue</TableHeadCell>
                <TableHeadCell className="text-right">Actions</TableHeadCell>
              </TableHeader>
              <TableBody>
                {filteredBoosts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-sm text-text-color-secondary">
                      No boosts found. {searchQuery ? 'Try adjusting your search.' : 'Create your first boost to get started.'}
                    </td>
                  </tr>
                ) : (
                  filteredBoosts.map(boost => (
                    <TableRow key={boost.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {boost.imageUrl ? (
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
                              <img src={boost.imageUrl} alt={boost.title} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                              <Zap className="w-5 h-5 text-white" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-text-color truncate">{boost.title}</p>
                            <p className="text-xs text-text-color-muted truncate">{boost.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-text-color-secondary max-w-xs truncate">
                          {boost.description || '—'}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-text-color">{boost.priceCoins.toLocaleString()} W-C</span>
                      </TableCell>
                      <TableCell>
                        <button
                          onClick={() => onToggleStatus(boost.id)}
                          disabled={isSubmitting}
                          className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full transition-colors ${
                            boost.status === 'active'
                              ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300 hover:bg-success-200'
                              : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200'
                          }`}
                        >
                          {boost.status}
                        </button>
                      </TableCell>
                      <TableCell>
                        <span className="text-text-color">{boost.salesCount.toLocaleString()}</span>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-success-600">
                          {(boost.salesCount * boost.priceCoins).toLocaleString()} W-C
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setPreviewBoost(boost)}
                            className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                            title="Preview"
                          >
                            <Eye className="w-4 h-4 text-text-color-secondary" />
                          </button>
                          <button
                            onClick={() => handleEdit(boost)}
                            className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4 text-text-color-secondary" />
                          </button>
                          <button
                            onClick={() => setDeleteBoost(boost)}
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
      <BoostModal
        isOpen={createModalOpen}
        onClose={() => {
          setCreateModalOpen(false);
          setEditingBoost(null);
        }}
        onSave={onSaveBoost}
        product={editingBoost}
        isSubmitting={isSubmitting}
      />

      <BoostPreview
        isOpen={!!previewBoost}
        onClose={() => setPreviewBoost(null)}
        product={previewBoost}
        onEdit={() => {
          if (previewBoost) {
            handleEdit(previewBoost);
            setPreviewBoost(null);
          }
        }}
      />

      <DeleteConfirmationModal
        isOpen={!!deleteBoost}
        onClose={() => setDeleteBoost(null)}
        onConfirm={handleDelete}
        itemName={deleteBoost?.title || ''}
        itemType="Boost"
        warningMessage={deleteBoost?.salesCount ? `This boost has ${deleteBoost.salesCount} sales.` : undefined}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
