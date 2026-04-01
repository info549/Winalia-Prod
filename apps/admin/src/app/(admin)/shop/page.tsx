'use client';

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  ShoppingBag, Eye, EyeOff, Clock, AlertTriangle, Plus, Pencil,
  Copy, Trash2, Search, Tag, FolderOpen, Package, History, Gift,
  Star, Users, Palette, Coins, Zap, Trophy,
} from 'lucide-react';
import { PageHeader, ErrorBanner, SkeletonStatGrid, SkeletonTable } from '@/components/common';
import { GridWrapper } from '@/components/common/GridWrapper';
import { StatCard } from '@/components/common/StatCard';
import { EnhancedShopStats } from '@/components/shop/EnhancedShopStats';
import {
  TableShell, TableHeader, TableHeadCell, TableBody, TableRow, TableCell,
} from '@/components/common/TableShell';
import { MobileCardList, MobileActionButton } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import { useShopProductsData } from '@/hooks/data/useShopProductsData';
import { useShopProductActions } from '@/hooks/actions/useShopProductActions';
import { useShopTaxonomyData } from '@/hooks/data/useShopTaxonomyData';
import { useShopTaxonomyActions } from '@/hooks/actions/useShopTaxonomyActions';
import { defaultShopFilterState } from '@/config/features';
import { usePersistentFilters } from '@/hooks/data';
import { ShopFiltersEnhanced } from '@/components/shop/ShopFiltersEnhanced';

// Lazy load modals
const ShopProductModalTabbed = dynamic(
  () => import('@/components/shop/ShopProductModalTabbed').then(mod => ({ default: mod.ShopProductModalTabbed })),
  { ssr: false }
);

const ProductPreviewModalTabbed = dynamic(
  () => import('@/components/shop/ProductPreviewModalTabbed').then(mod => ({ default: mod.ProductPreviewModalTabbed })),
  { ssr: false }
);
import { CategoriesTab } from '@/components/shop/CategoriesTab';
import { CollectionsTab } from '@/components/shop/CollectionsTab';
import { ShopInventorySection } from '@/components/shop/ShopInventorySection';
import { PriceHistoryDrawer } from '@/components/shop/PriceHistoryDrawer';
import { AvatarsTab } from '@/components/shop/AvatarsTab';
import { TeamAvatarsTab } from '@/components/shop/TeamAvatarsTab';
import { CosmeticsTab } from '@/components/shop/CosmeticsTab';
import { TokensStickersTab } from '@/components/shop/TokensStickersTab';
import { BoostsTab } from '@/components/shop/BoostsTab';
import { useShopInventoryData } from '@/hooks/data/useShopInventoryData';
import { useShopInventoryActions } from '@/hooks/actions/useShopInventoryActions';
import { useShopPriceHistory } from '@/hooks/data/useShopPriceHistory';
import { useShopPricingActions } from '@/hooks/actions/useShopPricingActions';
import { useAuth } from '@/context/AuthContext';
import { getTypeLabel, getRarityClassName } from '@/lib/shop/preview';
import type { ShopProduct } from '@/types';

type ShopTab = 'avatars' | 'team-avatars' | 'cosmetics' | 'tokens-stickers' | 'boosts' | 'categories' | 'inventory';
const SHOP_TABS: { key: ShopTab; label: string; icon: React.ElementType }[] = [
  { key: 'avatars', label: 'Avatars', icon: Star },
  { key: 'team-avatars', label: 'Team Avatars', icon: Users },
  { key: 'cosmetics', label: 'Cosmetics', icon: Palette },
  { key: 'tokens-stickers', label: 'Tokens & Stickers', icon: Coins },
  { key: 'boosts', label: 'Boosts', icon: Zap },
  { key: 'categories', label: 'Categories', icon: Tag },
  { key: 'inventory', label: 'Inventory', icon: Package },
];

function getStatusPill(status: string) {
  const map: Record<string, string> = {
    active: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300',
    hidden: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    upcoming: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    archived: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
  };
  return map[status] ?? 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300';
}

export default function ShopPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<ShopTab>('avatars');
  const [priceHistoryProduct, setPriceHistoryProduct] = useState<ShopProduct | null>(null);

  // Taxonomy (single source of truth for categories & collections)
  const taxonomy = useShopTaxonomyData();
  const taxonomyActions = useShopTaxonomyActions({
    categories: taxonomy.categories,
    collections: taxonomy.collections,
    dispatchCategories: taxonomy.dispatchCategories,
    dispatchCollections: taxonomy.dispatchCollections,
  });

  // Filters
  const { filters, updateFilter } = usePersistentFilters('shop', defaultShopFilterState, { syncToUrl: true });

  // Products data
  const {
    data: products, filteredProducts, selectedProduct, setSelectedProduct,
    dispatch, loading, error, stats, refetch,
  } = useShopProductsData({
    searchQuery: filters.searchQuery,
    categoryFilter: filters.categoryFilter,
    statusFilter: filters.statusFilter,
    rarityFilter: filters.rarityFilter,
    collectionFilter: filters.collectionFilter,
  });

  // Product actions
  const {
    createProduct, editProduct, deleteProduct, toggleStatus, duplicateProduct,
    isSubmitting, error: actionError,
  } = useShopProductActions({ products, dispatch });

  // Price history (for the currently selected product)
  const priceHistory = useShopPriceHistory(priceHistoryProduct?.id ?? null);
  const pricingActions = useShopPricingActions({
    products,
    priceHistory: priceHistory.allEntries,
    dispatchProducts: dispatch,
    dispatchHistory: priceHistory.dispatchHistory,
    adminName: user?.name ?? 'Admin',
  });

  // Pricing stats
  const promoCount = products.filter(p => p.isFreePromo).length;
  const discountCount = products.filter(p => p.discount?.isActive).length;

  // Inventory (reads from shared products reducer)
  const inventory = useShopInventoryData({ products });
  const inventoryActions = useShopInventoryActions({
    products,
    ownerships: inventory.ownerships,
    dispatchProducts: dispatch,
    dispatchOwnerships: inventory.dispatchOwnerships,
  });

  // Modal state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ShopProduct | null>(null);
  const [previewProduct, setPreviewProduct] = useState<ShopProduct | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<ShopProduct | null>(null);

  const handleFilterByCollection = useCallback((name: string) => {
    updateFilter('collectionFilter', name);
    setActiveTab('avatars');
  }, [updateFilter]);

  const handleCreate = useCallback(() => { setEditingProduct(null); setProductModalOpen(true); }, []);
  const handleEdit = useCallback((p: ShopProduct) => { setEditingProduct(p); setProductModalOpen(true); }, []);
  const handleSave = useCallback(async (p: ShopProduct) => editingProduct ? editProduct(p) : createProduct(p), [editingProduct, editProduct, createProduct]);
  const handleDelete = useCallback(async () => { if (!deleteConfirm) return; await deleteProduct(deleteConfirm.id); setDeleteConfirm(null); }, [deleteConfirm, deleteProduct]);
  const handleToggleStatus = useCallback((id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
      const newStatus = product.status === 'active' ? 'hidden' : 'active';
      toggleStatus(id, newStatus);
    }
  }, [products, toggleStatus]);

  // Mobile cards
  const mobileCards: MobileCardItem[] = filteredProducts.map(product => ({
    id: product.id,
    primary: (
      <div className="flex items-center gap-3">
        {product.imageUrl ? (
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-hover flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-lg bg-surface-hover flex-shrink-0 flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-text-color-muted" />
          </div>
        )}
        <div className="min-w-0">
          <p className="font-medium text-text-color truncate">{product.title}</p>
          <p className="text-xs text-text-color-secondary">{getTypeLabel(product.type)}</p>
        </div>
      </div>
    ),
    badge: <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusPill(product.status)}`}>{product.status}</span>,
    fields: [
      { label: 'Price', value: `${product.priceCoins.toLocaleString()} Coins` },
      { label: 'Sales', value: product.salesCount.toLocaleString() },
      { label: 'Collection', value: product.collection ?? '—' },
      { label: 'Inventory', value: product.inventoryType === 'limited' ? `${product.stockRemaining ?? 0}/${product.stockTotal ?? 0}` : 'Unlimited' },
    ],
    actions: (
      <>
        <MobileActionButton onClick={() => setPreviewProduct(product)} icon={<Search className="w-4 h-4" />} label="Preview" variant="primary" />
        <MobileActionButton onClick={() => handleEdit(product)} icon={<Pencil className="w-4 h-4" />} label="Edit" />
        <MobileActionButton onClick={() => duplicateProduct(product.id)} icon={<Copy className="w-4 h-4" />} label="Duplicate" />
        <MobileActionButton onClick={() => setDeleteConfirm(product)} icon={<Trash2 className="w-4 h-4" />} label="Delete" variant="danger" />
      </>
    ),
  }));

  return (
    <div className="space-y-6 fade-in">
      <PageHeader
        title="Shop"
        description="Manage avatars, cosmetics, boosts, battle pass, and inventory."
        breadcrumbs={[{ label: 'Dashboard', href: '/' }, { label: 'Shop' }]}
      />

      {/* Secondary tabs */}
      <div className="flex items-center gap-1 border-b border-border-color" role="tablist" aria-label="Shop sections">
        {SHOP_TABS.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button key={tab.key} role="tab" aria-selected={active} onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset min-h-[44px] ${active ? 'border-brand-600 text-brand-600' : 'border-transparent text-text-color-secondary hover:text-text-color hover:border-border-color'}`}>
              <Icon className="w-4 h-4" />{tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Avatars Tab ─────────────────────────────────────── */}
      {activeTab === 'avatars' && (
        <AvatarsTab
          avatars={filteredProducts.filter(p => p.type === 'avatar')}
          avatarStats={{
            totalAvatars: products.filter(p => p.type === 'avatar').length,
            totalTrend: 5,
            totalSparkline: [10, 12, 15, 18],
            epicCount: products.filter(p => p.type === 'avatar' && p.rarity === 'Epic').length,
            epicTrend: 3,
            epicSparkline: [5, 6, 7, 8],
            legendaryCount: products.filter(p => p.type === 'avatar' && p.rarity === 'Legendary').length,
            legendaryTrend: 8,
            legendarySparkline: [3, 4, 5, 6],
            mythicalCount: products.filter(p => p.type === 'avatar' && p.rarity === 'Mythical').length,
            mythicalTrend: 2,
            mythicalSparkline: [1, 1, 2, 2],
            totalSales: products.filter(p => p.type === 'avatar').reduce((sum, p) => sum + p.salesCount, 0),
            salesTotalTrend: 12,
            salesTotalSparkline: [100, 120, 140, 160],
            totalRevenue: products.filter(p => p.type === 'avatar').reduce((sum, p) => sum + (p.salesCount * p.priceCoins), 0),
            revenueTrend: 15,
            revenueSparkline: [5000, 6000, 7000, 8000],
          }}
          loading={loading}
          error={error}
          onRefetch={refetch}
          onSaveAvatar={async (avatar) => {
            const success = avatar.id && products.find(p => p.id === avatar.id) 
              ? await editProduct(avatar)
              : await createProduct(avatar);
            return success;
          }}
          onDeleteAvatar={async (id) => {
            return await deleteProduct(id);
          }}
          onToggleStatus={handleToggleStatus}
          isSubmitting={isSubmitting}
        />
      )}

      {/* ── Team Avatars Tab ─────────────────────────────────────── */}
      {activeTab === 'team-avatars' && (
        <TeamAvatarsTab
          teamAvatars={filteredProducts.filter(p => p.type === 'team_avatar')}
          teamAvatarStats={{
            totalTeamAvatars: products.filter(p => p.type === 'team_avatar').length,
            totalTrend: 4,
            totalSparkline: [8, 10, 12, 14],
            activeTeams: products.filter(p => p.type === 'team_avatar' && p.status === 'active').length,
            activeTrend: 6,
            activeSparkline: [6, 7, 8, 9],
            popularTeams: 5,
            popularTrend: 10,
            popularSparkline: [3, 4, 4, 5],
            recentAdditions: 3,
            recentTrend: 50,
            recentSparkline: [1, 2, 2, 3],
            totalSales: products.filter(p => p.type === 'team_avatar').reduce((sum, p) => sum + p.salesCount, 0),
            salesTotalTrend: 8,
            salesTotalSparkline: [50, 60, 70, 80],
            totalRevenue: products.filter(p => p.type === 'team_avatar').reduce((sum, p) => sum + (p.salesCount * p.priceCoins), 0),
            revenueTrend: 10,
            revenueSparkline: [2000, 2500, 3000, 3500],
          }}
          loading={loading}
          error={error}
          onRefetch={refetch}
          onSaveTeamAvatar={async (avatar) => {
            const success = avatar.id && products.find(p => p.id === avatar.id) 
              ? await editProduct(avatar)
              : await createProduct(avatar);
            return success;
          }}
          onDeleteTeamAvatar={async (id) => {
            return await deleteProduct(id);
          }}
          onToggleStatus={handleToggleStatus}
          isSubmitting={isSubmitting}
        />
      )}

      {/* ── Cosmetics Tab ─────────────────────────────────────── */}
      {activeTab === 'cosmetics' && (
        <CosmeticsTab
          cosmetics={filteredProducts.filter(p => ['name_color', 'name_effect', 'decoration'].includes(p.type))}
          cosmeticStats={{
            totalCosmetics: products.filter(p => ['name_color', 'name_effect', 'decoration'].includes(p.type)).length,
            totalTrend: 7,
            totalSparkline: [15, 18, 20, 22],
            nameColors: products.filter(p => p.type === 'name_color').length,
            colorsTrend: 5,
            colorsSparkline: [5, 6, 7, 8],
            nameEffects: products.filter(p => p.type === 'name_effect').length,
            effectsTrend: 8,
            effectsSparkline: [4, 5, 6, 7],
            decorations: products.filter(p => p.type === 'decoration').length,
            decorationsTrend: 10,
            decorationsSparkline: [3, 4, 5, 6],
            totalSales: products.filter(p => ['name_color', 'name_effect', 'decoration'].includes(p.type)).reduce((sum, p) => sum + p.salesCount, 0),
            salesTotalTrend: 12,
            salesTotalSparkline: [80, 90, 100, 110],
            totalRevenue: products.filter(p => ['name_color', 'name_effect', 'decoration'].includes(p.type)).reduce((sum, p) => sum + (p.salesCount * p.priceCoins), 0),
            revenueTrend: 14,
            revenueSparkline: [3000, 3500, 4000, 4500],
          }}
          loading={loading}
          error={error}
          onRefetch={refetch}
          onSaveCosmetic={async (cosmetic) => {
            const success = cosmetic.id && products.find(p => p.id === cosmetic.id) 
              ? await editProduct(cosmetic)
              : await createProduct(cosmetic);
            return success;
          }}
          onDeleteCosmetic={async (id) => {
            return await deleteProduct(id);
          }}
          onToggleStatus={handleToggleStatus}
          isSubmitting={isSubmitting}
        />
      )}

      {/* ── Tokens & Stickers Tab ─────────────────────────────────────── */}
      {activeTab === 'tokens-stickers' && (
        <TokensStickersTab
          items={filteredProducts.filter(p => ['token', 'sticker'].includes(p.type))}
          itemStats={{
            totalItems: products.filter(p => ['token', 'sticker'].includes(p.type)).length,
            totalTrend: 6,
            totalSparkline: [12, 14, 16, 18],
            totalTokens: products.filter(p => p.type === 'token').length,
            tokensTrend: 8,
            tokensSparkline: [6, 7, 8, 9],
            totalStickers: products.filter(p => p.type === 'sticker').length,
            stickersTrend: 4,
            stickersSparkline: [5, 6, 7, 8],
            lowStock: products.filter(p => ['token', 'sticker'].includes(p.type) && p.inventoryType === 'limited' && (p.stockRemaining ?? 0) < 10).length,
            lowStockTrend: -20,
            lowStockSparkline: [8, 6, 4, 3],
            totalSales: products.filter(p => ['token', 'sticker'].includes(p.type)).reduce((sum, p) => sum + p.salesCount, 0),
            salesTotalTrend: 10,
            salesTotalSparkline: [60, 70, 80, 90],
            totalRevenue: products.filter(p => ['token', 'sticker'].includes(p.type)).reduce((sum, p) => sum + (p.salesCount * p.priceCoins), 0),
            revenueTrend: 12,
            revenueSparkline: [2500, 3000, 3500, 4000],
          }}
          loading={loading}
          error={error}
          onRefetch={refetch}
          onSaveItem={async (item) => {
            const success = item.id && products.find(p => p.id === item.id) 
              ? await editProduct(item)
              : await createProduct(item);
            return success;
          }}
          onDeleteItem={async (id) => {
            return await deleteProduct(id);
          }}
          onToggleStatus={handleToggleStatus}
          isSubmitting={isSubmitting}
        />
      )}

      {/* ── Boosts Tab ─────────────────────────────────────── */}
      {activeTab === 'boosts' && (
        <BoostsTab
          boosts={filteredProducts.filter(p => p.type === 'boost')}
          boostStats={{
            totalBoosts: products.filter(p => p.type === 'boost').length,
            totalTrend: 9,
            totalSparkline: [8, 10, 12, 14],
            activeBoosts: products.filter(p => p.type === 'boost' && p.status === 'active').length,
            activeTrend: 12,
            activeSparkline: [6, 7, 8, 9],
            popularBoosts: 4,
            popularTrend: 15,
            popularSparkline: [2, 3, 3, 4],
            activeUsers: 150,
            usersTrend: 20,
            usersSparkline: [100, 120, 140, 150],
            totalSales: products.filter(p => p.type === 'boost').reduce((sum, p) => sum + p.salesCount, 0),
            salesTotalTrend: 18,
            salesTotalSparkline: [40, 50, 60, 70],
            totalRevenue: products.filter(p => p.type === 'boost').reduce((sum, p) => sum + (p.salesCount * p.priceCoins), 0),
            revenueTrend: 22,
            revenueSparkline: [1500, 2000, 2500, 3000],
          }}
          loading={loading}
          error={error}
          onRefetch={refetch}
          onSaveBoost={async (boost) => {
            const success = boost.id && products.find(p => p.id === boost.id) 
              ? await editProduct(boost)
              : await createProduct(boost);
            return success;
          }}
          onDeleteBoost={async (id) => {
            return await deleteProduct(id);
          }}
          onToggleStatus={handleToggleStatus}
          isSubmitting={isSubmitting}
        />
      )}


      {/* ── Categories Tab ───────────────────────────────────── */}
      {activeTab === 'categories' && (
        <CategoriesTab
          categories={taxonomy.categories}
          categoryStats={taxonomy.categoryStats}
          loading={taxonomy.loading}
          error={taxonomy.error}
          onRefetch={taxonomy.refetch}
          onCreateCategory={taxonomyActions.createCategory}
          onEditCategory={taxonomyActions.editCategory}
          onDeleteCategory={taxonomyActions.deleteCategory}
          onReorderCategories={taxonomyActions.reorderCategories}
          isSubmitting={taxonomyActions.isCategorySubmitting}
          actionError={taxonomyActions.categoryError}
        />
      )}

      {/* ── Inventory Tab ────────────────────────────────────── */}
      {activeTab === 'inventory' && (
        <ShopInventorySection
          products={products}
          limitedProducts={inventory.limitedProducts}
          lowStockAlerts={inventory.lowStockAlerts}
          soldOutItems={inventory.soldOutItems}
          stats={inventory.stats}
          enhancedStats={inventory.enhancedStats}
          ownerships={inventory.ownerships}
          getOwnershipsByProduct={inventory.getOwnershipsByProduct}
          loading={inventory.loading}
          error={inventory.error}
          onRefetch={inventory.refetch}
          onAdjustStock={inventoryActions.adjustStock}
          onRestock={inventoryActions.restock}
          onToggleAutoDisable={inventoryActions.toggleAutoDisable}
          onForceDisable={inventoryActions.forceDisable}
          onRevokeOwnership={inventoryActions.revokeOwnership}
          onResendAsset={inventoryActions.resendAsset}
          isProductSubmitting={inventoryActions.isProductSubmitting}
          isOwnershipSubmitting={inventoryActions.isOwnershipSubmitting}
          productError={inventoryActions.productError}
          ownershipError={inventoryActions.ownershipError}
        />
      )}
    </div>
  );
}