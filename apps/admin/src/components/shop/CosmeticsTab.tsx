'use client';

import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Eye, Palette, Sparkles, Award, Search } from 'lucide-react';
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from '@/components/common';
import { TableShell, TableHeader, TableHeadCell, TableBody, TableRow, TableCell } from '@/components/common/TableShell';
import { MobileCardList } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import type { ShopProduct } from '@/types';
import { NameColorModal } from './NameColorModal';
import { NameEffectModal } from './NameEffectModal';
import { DecorationModal } from './DecorationModal';
import { NameColorPreview } from './NameColorPreview';
import { NameEffectPreview } from './NameEffectPreview';
import { DecorationPreview } from './DecorationPreview';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { EnhancedCosmeticsStats } from './EnhancedCosmeticsStats';

interface CosmeticsTabProps {
  cosmetics: ShopProduct[];
  cosmeticStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onSaveCosmetic: (cosmetic: ShopProduct) => Promise<boolean>;
  onDeleteCosmetic: (id: string) => Promise<boolean>;
  onToggleStatus: (id: string) => void;
  isSubmitting: boolean;
}

const COSMETIC_TYPE_LABELS = {
  name_color: 'Name Color',
  name_effect: 'Name Effect',
  decoration: 'Decoration',
};

const COSMETIC_TYPE_ICONS = {
  name_color: Palette,
  name_effect: Sparkles,
  decoration: Award,
};

export function CosmeticsTab({
  cosmetics,
  cosmeticStats,
  loading,
  error,
  onRefetch,
  onSaveCosmetic,
  onDeleteCosmetic,
  onToggleStatus,
  isSubmitting,
}: CosmeticsTabProps) {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [createType, setCreateType] = useState<'name_color' | 'name_effect' | 'decoration'>('name_color');
  const [editingCosmetic, setEditingCosmetic] = useState<ShopProduct | null>(null);
  const [previewCosmetic, setPreviewCosmetic] = useState<ShopProduct | null>(null);
  const [deleteCosmetic, setDeleteCosmetic] = useState<ShopProduct | null>(null);

  const handleCreate = (type: 'name_color' | 'name_effect' | 'decoration') => {
    setCreateType(type);
    setEditingCosmetic(null);
    setCreateModalOpen(true);
  };

  const handleEdit = (cosmetic: ShopProduct) => {
    setEditingCosmetic(cosmetic);
    setCreateModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteCosmetic) return;
    const success = await onDeleteCosmetic(deleteCosmetic.id);
    if (success) {
      setDeleteCosmetic(null);
    }
  };

  const getModalType = () => {
    if (editingCosmetic) return editingCosmetic.type as 'name_color' | 'name_effect' | 'decoration';
    return createType;
  };

  const filteredCosmetics = useMemo(() => {
    return cosmetics.filter(cosmetic => {
      const matchesType = typeFilter === 'all' || cosmetic.type === typeFilter;
      const matchesSearch = !searchQuery || 
        cosmetic.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [cosmetics, typeFilter, searchQuery]);

  const mobileCards: MobileCardItem[] = filteredCosmetics.map(cosmetic => {
    const Icon = COSMETIC_TYPE_ICONS[cosmetic.type as keyof typeof COSMETIC_TYPE_ICONS] || Palette;
    
    return {
      id: cosmetic.id,
      primary: (
        <div className="flex items-center gap-3">
          {cosmetic.type === 'name_color' && cosmetic.colorHex ? (
            <div 
              className="w-10 h-10 rounded-lg flex-shrink-0 border border-border-color"
              style={{ backgroundColor: cosmetic.colorHex }}
            />
          ) : cosmetic.imageUrl ? (
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
              <img src={cosmetic.imageUrl} alt={cosmetic.title} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-text-color-muted" />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-medium text-text-color truncate">{cosmetic.title}</p>
            <p className="text-xs text-text-color-muted truncate">
              {COSMETIC_TYPE_LABELS[cosmetic.type as keyof typeof COSMETIC_TYPE_LABELS] || cosmetic.type}
            </p>
          </div>
        </div>
      ),
      badge: (
        <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${
          cosmetic.status === 'active'
            ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
        }`}>
          {cosmetic.status}
        </span>
      ),
      fields: [
        { label: 'Type', value: COSMETIC_TYPE_LABELS[cosmetic.type as keyof typeof COSMETIC_TYPE_LABELS] || cosmetic.type },
        { label: 'Price', value: `${cosmetic.priceCoins.toLocaleString()} W-Coins` },
        { label: 'Sales', value: cosmetic.salesCount.toLocaleString() },
      ],
      actions: (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewCosmetic(cosmetic)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={() => handleEdit(cosmetic)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => setDeleteCosmetic(cosmetic)}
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
        <EnhancedCosmeticsStats stats={cosmeticStats} />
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
              placeholder="Search cosmetics..."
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
            <option value="name_color">Name Colors</option>
            <option value="name_effect">Name Effects</option>
            <option value="decoration">Decorations</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleCreate('name_color')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-pink-600 to-purple-600 text-white hover:from-pink-700 hover:to-purple-700 transition-colors text-sm font-medium"
          >
            <Palette className="w-4 h-4" />
            Add Name Color
          </button>
          <button
            onClick={() => handleCreate('name_effect')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 transition-colors text-sm font-medium"
          >
            <Sparkles className="w-4 h-4" />
            Add Name Effect
          </button>
          <button
            onClick={() => handleCreate('decoration')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700 transition-colors text-sm font-medium"
          >
            <Award className="w-4 h-4" />
            Add Decoration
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
                <TableHeadCell>Cosmetic</TableHeadCell>
                <TableHeadCell>Type</TableHeadCell>
                <TableHeadCell>Preview</TableHeadCell>
                <TableHeadCell>Price</TableHeadCell>
                <TableHeadCell>Status</TableHeadCell>
                <TableHeadCell>Sales</TableHeadCell>
                <TableHeadCell className="text-right">Actions</TableHeadCell>
              </TableHeader>
              <TableBody>
                {filteredCosmetics.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-sm text-text-color-secondary">
                      No cosmetics found. {searchQuery || typeFilter !== 'all' ? 'Try adjusting your filters.' : 'Create your first cosmetic item to get started.'}
                    </td>
                  </tr>
                ) : (
                  filteredCosmetics.map(cosmetic => {
                    const Icon = COSMETIC_TYPE_ICONS[cosmetic.type as keyof typeof COSMETIC_TYPE_ICONS] || Palette;
                    
                    return (
                      <TableRow key={cosmetic.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {cosmetic.type === 'name_color' && cosmetic.colorHex ? (
                              <div 
                                className="w-10 h-10 rounded-lg flex-shrink-0 border border-border-color"
                                style={{ backgroundColor: cosmetic.colorHex }}
                              />
                            ) : cosmetic.imageUrl ? (
                              <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
                                <img src={cosmetic.imageUrl} alt={cosmetic.title} className="w-full h-full object-cover" />
                              </div>
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0">
                                <Icon className="w-5 h-5 text-text-color-muted" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-medium text-text-color truncate">{cosmetic.title}</p>
                              <p className="text-xs text-text-color-muted truncate">{cosmetic.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-text-color">
                            {COSMETIC_TYPE_LABELS[cosmetic.type as keyof typeof COSMETIC_TYPE_LABELS] || cosmetic.type}
                          </span>
                        </TableCell>
                        <TableCell>
                          {cosmetic.type === 'name_color' && cosmetic.colorHex && (
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-6 h-6 rounded border border-border-color"
                                style={{ backgroundColor: cosmetic.colorHex }}
                              />
                              <span className="text-xs text-text-color-muted font-mono">{cosmetic.colorHex}</span>
                            </div>
                          )}
                          {cosmetic.type === 'name_effect' && cosmetic.effectType && (
                            <span className="text-xs text-text-color-muted">{cosmetic.effectType}</span>
                          )}
                          {cosmetic.type === 'decoration' && cosmetic.decorationVariant && (
                            <span className="text-xs text-text-color-muted">{cosmetic.decorationVariant}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="font-medium text-text-color">{cosmetic.priceCoins.toLocaleString()} W-C</span>
                        </TableCell>
                        <TableCell>
                          <button
                            onClick={() => onToggleStatus(cosmetic.id)}
                            disabled={isSubmitting}
                            className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full transition-colors ${
                              cosmetic.status === 'active'
                                ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300 hover:bg-success-200'
                                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200'
                            }`}
                          >
                            {cosmetic.status}
                          </button>
                        </TableCell>
                        <TableCell>
                          <span className="text-text-color">{cosmetic.salesCount.toLocaleString()}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setPreviewCosmetic(cosmetic)}
                              className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                              title="Preview"
                            >
                              <Eye className="w-4 h-4 text-text-color-secondary" />
                            </button>
                            <button
                              onClick={() => handleEdit(cosmetic)}
                              className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                              title="Edit"
                            >
                              <Pencil className="w-4 h-4 text-text-color-secondary" />
                            </button>
                            <button
                              onClick={() => setDeleteCosmetic(cosmetic)}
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

      {/* Modals - Render appropriate modal based on product type */}
      {getModalType() === 'name_color' && (
        <NameColorModal
          isOpen={createModalOpen}
          onClose={() => {
            setCreateModalOpen(false);
            setEditingCosmetic(null);
          }}
          onSave={onSaveCosmetic}
          product={editingCosmetic}
          isSubmitting={isSubmitting}
        />
      )}

      {getModalType() === 'name_effect' && (
        <NameEffectModal
          isOpen={createModalOpen}
          onClose={() => {
            setCreateModalOpen(false);
            setEditingCosmetic(null);
          }}
          onSave={onSaveCosmetic}
          product={editingCosmetic}
          isSubmitting={isSubmitting}
        />
      )}

      {getModalType() === 'decoration' && (
        <DecorationModal
          isOpen={createModalOpen}
          onClose={() => {
            setCreateModalOpen(false);
            setEditingCosmetic(null);
          }}
          onSave={onSaveCosmetic}
          product={editingCosmetic}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Preview Modals - Render appropriate preview based on product type */}
      {previewCosmetic?.type === 'name_color' && (
        <NameColorPreview
          isOpen={!!previewCosmetic}
          onClose={() => setPreviewCosmetic(null)}
          product={previewCosmetic}
          onEdit={() => {
            if (previewCosmetic) {
              handleEdit(previewCosmetic);
              setPreviewCosmetic(null);
            }
          }}
        />
      )}

      {previewCosmetic?.type === 'name_effect' && (
        <NameEffectPreview
          isOpen={!!previewCosmetic}
          onClose={() => setPreviewCosmetic(null)}
          product={previewCosmetic}
          onEdit={() => {
            if (previewCosmetic) {
              handleEdit(previewCosmetic);
              setPreviewCosmetic(null);
            }
          }}
        />
      )}

      {previewCosmetic?.type === 'decoration' && (
        <DecorationPreview
          isOpen={!!previewCosmetic}
          onClose={() => setPreviewCosmetic(null)}
          product={previewCosmetic}
          onEdit={() => {
            if (previewCosmetic) {
              handleEdit(previewCosmetic);
              setPreviewCosmetic(null);
            }
          }}
        />
      )}

      <DeleteConfirmationModal
        isOpen={!!deleteCosmetic}
        onClose={() => setDeleteCosmetic(null)}
        onConfirm={handleDelete}
        itemName={deleteCosmetic?.title || ''}
        itemType={deleteCosmetic ? COSMETIC_TYPE_LABELS[deleteCosmetic.type as keyof typeof COSMETIC_TYPE_LABELS] : 'Cosmetic'}
        warningMessage={deleteCosmetic?.salesCount ? `This ${COSMETIC_TYPE_LABELS[deleteCosmetic.type as keyof typeof COSMETIC_TYPE_LABELS]?.toLowerCase()} has ${deleteCosmetic.salesCount} sales.` : undefined}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
