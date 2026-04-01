/**
 * Server helper — Shop Products & Taxonomy
 * Single source of truth for shop data fetching.
 */
import { mockShopProducts, mockShopCategories, mockShopCollections, mockShopOwnerships, mockShopPriceHistory } from '@/data/mockData';
import type { ShopProduct, ShopAsset, ShopStats, ShopCategory, ShopCollection, ShopOwnership, ShopPriceHistory } from '@/types';

export function getShopProducts(): ShopProduct[] {
  return mockShopProducts;
}

export function getShopProductById(id: string): ShopProduct | undefined {
  return mockShopProducts.find(p => p.id === id);
}

export function getShopAssets(): ShopAsset[] {
  return mockShopProducts.flatMap(p => p.assets);
}

export function getShopStats(): ShopStats {
  const products = mockShopProducts;
  const LOW_STOCK_THRESHOLD = 50;

  return {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.status === 'active').length,
    hiddenProducts: products.filter(p => p.status === 'hidden').length,
    upcomingProducts: products.filter(p => p.status === 'upcoming').length,
    lowStockProducts: products.filter(
      p => p.inventoryType === 'limited' && (p.stockRemaining ?? 0) < LOW_STOCK_THRESHOLD
    ).length,
    totalRevenue: products.reduce((sum, p) => sum + p.salesCount * p.priceCoins, 0),
  };
}

// ── Taxonomy ──────────────────────────────────────────────────────────

export function getShopCategories(): ShopCategory[] {
  return [...mockShopCategories].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getShopCategoryById(id: string): ShopCategory | undefined {
  return mockShopCategories.find(c => c.id === id);
}

export function getShopCollections(): ShopCollection[] {
  return [...mockShopCollections].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getShopCollectionById(id: string): ShopCollection | undefined {
  return mockShopCollections.find(c => c.id === id);
}

// ── Ownership ─────────────────────────────────────────────────────────

export function getShopOwnerships(): ShopOwnership[] {
  return mockShopOwnerships;
}

export function getShopOwnershipsByProduct(productId: string): ShopOwnership[] {
  return mockShopOwnerships.filter(o => o.productId === productId);
}

export function getShopOwnershipsByUser(userId: string): ShopOwnership[] {
  return mockShopOwnerships.filter(o => o.userId === userId);
}

// ── Price History ─────────────────────────────────────────────────────

export function getShopPriceHistory(): ShopPriceHistory[] {
  return mockShopPriceHistory;
}

export function getShopPriceHistoryByProduct(productId: string): ShopPriceHistory[] {
  return mockShopPriceHistory
    .filter(h => h.productId === productId)
    .sort((a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime());
}