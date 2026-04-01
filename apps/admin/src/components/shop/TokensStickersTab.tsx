'use client';

import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Eye, Coins, Sticker, Search } from 'lucide-react';
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from '@/components/common';
import { TableShell, TableHeader, TableHeadCell, TableBody, TableRow, TableCell } from '@/components/common/TableShell';
import { MobileCardList } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import type { ShopProduct } from '@/types';
import { TokenStickerModal } from './TokenStickerModal';
import { TokenStickerPreview } from './TokenStickerPreview';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { EnhancedTokensStickersStats } from './EnhancedTokensStickersStats';

interface TokensStickersTabProps {
  items: ShopProduct[];
  itemStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onSaveItem: (item: ShopProduct) => Promise<boolean>;
  onDeleteItem: (id: string) => Promise<boolean>;
  onToggleStatus: (id: string) => void;
  isSubmitting: boolean;
}

export function TokensStickersTab({
  items,
  itemStats,
  loading,
  error,
  onRefetch,
  onSaveItem,
  onDeleteItem,
  onToggleStatus,
  isSubmitting,
}: TokensStickersTabProps) {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [createType, setCreateType] = useState<'token' | 'sticker'>('token');
  const [editingItem, setEditingItem] = useState<ShopProduct | null>(null);
  const [previewItem, setPreviewItem] = useState<ShopProduct | null>(null);
  const [deleteItem, setDeleteItem] = useState<ShopProduct | null>(null);

  const handleCreate = (type: 'token' | 'sticker') => {
    setCreateType(type);
    setEditingItem(null);
    setCreateModalOpen(true);
  };

  const handleEdit = (item: ShopProduct) => {
    setEditingItem(item);
    setCreateModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    const success = await onDeleteItem(deleteItem.id);
    if (success) {
      setDeleteItem(null);
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      const matchesSearch = !searchQuery || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [items, typeFilter, searchQuery]);

  const mobileCards: MobileCardItem[] = filteredItems.map(item => {
    const Icon = item.type === 'token' ? Coins : Sticker;
    
    return {
      id: item.id,
      primary: (
        <div className="flex items-center gap-3">
          {item.imageUrl ? (
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-text-color-muted" />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-medium text-text-color truncate">{item.title}</p>
            <p className="text-xs text-text-color-muted truncate capitalize">{item.type}</p>
          </div>
        </div>
      ),
      badge: (
        <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${
          item.status === 'active'
            ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
        }`}>
          {item.status}
        </span>
      ),
      fields: [
        { label: 'Type', value: item.type === 'token' ? 'Token' : 'Sticker' },
        { label: 'Price', value: `${item.priceCoins.toLocaleString()} W-Coins` },
        { label: 'Sales', value: item.salesCount.toLocaleString() },
        { label: 'Stock', value: item.inventoryType === 'limited' ? `${item.stockRemaining ?? 0} / ${item.stockTotal ?? 0}` : 'Unlimited' },
      ],
      actions: (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewItem(item)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={() => handleEdit(item)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => setDeleteItem(item)}
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-error-200 text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors text-sm disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      ),
    };
  });

  return (
    <div className="space-y-6">
      {error && <ErrorBanner message={error.message} onRetry={onRefetch} />}

      {/* Stats Grid */}
      {loading ? (
        <SkeletonStatGrid count={6} />
      ) : (
        <EnhancedTokensStickersStats stats={itemStats} />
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
              placeholder="Search tokens & stickers..."
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
          >
            <option value="all">All Types</option>
            <option value="token">Tokens</option>
            <option value="sticker">Stickers</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleCreate('token')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
          >
            <Coins className="w-4 h-4" />
            Add Token
          </button>
          <button
            onClick={() => handleCreate('sticker')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors text-sm font-medium"
          >
            <Sticker className="w-4 h-4" />
            Add Sticker
          </button>
        </div>
      </div>

      {/* Desktop Table */}
      {loading ? (
        <SkeletonTable />
      ) : (
        <>
          <div className="hidden sm:block">
            <TableShell>
              <TableHeader>
                <TableHeadCell>Item</TableHeadCell>
                <TableHeadCell>Type</TableHeadCell>
                <TableHeadCell>Price</TableHeadCell>
                <TableHeadCell>Stock</TableHeadCell>
                <TableHeadCell>Status</TableHeadCell>
                <TableHeadCell>Sales</TableHeadCell>
                <TableHeadCell className="text-right">Actions</TableHeadCell>
              </TableHeader>
              <TableBody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-sm text-text-color-secondary">
                      No items found. {searchQuery || typeFilter !== 'all' ? 'Try adjusting your filters.' : 'Create your first token or sticker to get started.'}
                    </td>
                  </tr>
                ) : (
                  filteredItems.map(item => {
                    const Icon = item.type === 'token' ? Coins : Sticker;
                    
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {item.imageUrl ? (
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
                                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                              </div>
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0">
                                <Icon className="w-5 h-5 text-text-color-muted" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-medium text-text-color truncate">{item.title}</p>
                              <p className="text-xs text-text-color-muted truncate">{item.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full ${
                            item.type === 'token'
                              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                              : 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300'
                          }`}>
                            <Icon className="w-3 h-3" />
                            {item.type === 'token' ? 'Token' : 'Sticker'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium text-text-color">{item.priceCoins.toLocaleString()} W-C</span>
                        </TableCell>
                        <TableCell>
                          {item.inventoryType === 'limited' ? (
                            <span className="text-sm text-text-color">
                              {item.stockRemaining ?? 0} / {item.stockTotal ?? 0}
                            </span>
                          ) : (
                            <span className="text-sm text-text-color-muted">Unlimited</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <button
                            onClick={() => onToggleStatus(item.id)}
                            disabled={isSubmitting}
                            className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full transition-colors ${
                              item.status === 'active'
                                ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300 hover:bg-success-200'
                                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200'
                            }`}
                          >
                            {item.status}
                          </button>
                        </TableCell>
                        <TableCell>
                          <span className="text-text-color">{item.salesCount.toLocaleString()}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setPreviewItem(item)}
                              className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                              title="Preview"
                            >
                              <Eye className="w-4 h-4 text-text-color-secondary" />
                            </button>
                            <button
                              onClick={() => handleEdit(item)}
                              className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                              title="Edit"
                            >
                              <Pencil className="w-4 h-4 text-text-color-secondary" />
                            </button>
                            <button
                              onClick={() => setDeleteItem(item)}
                              disabled={isSubmitting}
                              className="p-1.5 rounded hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors disabled:opacity-50"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4 text-error-600" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </TableShell>
          </div>

          {/* Mobile Cards */}
          <MobileCardList items={mobileCards} />
        </>
      )}

      {/* Modals */}
      <TokenStickerModal
        isOpen={createModalOpen}
        onClose={() => {
          setCreateModalOpen(false);
          setEditingItem(null);
        }}
        onSave={onSaveItem}
        product={editingItem}
        productType={editingItem?.type as 'token' | 'sticker' || createType}
        isSubmitting={isSubmitting}
      />

      <TokenStickerPreview
        isOpen={!!previewItem}
        onClose={() => setPreviewItem(null)}
        product={previewItem}
        onEdit={() => {
          if (previewItem) {
            handleEdit(previewItem);
            setPreviewItem(null);
          }
        }}
      />

      <DeleteConfirmationModal
        isOpen={!!deleteItem}
        onClose={() => setDeleteItem(null)}
        onConfirm={handleDelete}
        itemName={deleteItem?.title || ''}
        itemType={deleteItem?.type === 'token' ? 'Token' : 'Sticker'}
        warningMessage={deleteItem?.salesCount ? `This ${deleteItem.type} has ${deleteItem.salesCount} sales.` : undefined}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
