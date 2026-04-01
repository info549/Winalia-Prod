import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getShopProducts, getShopStats } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi' ;
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { ShopProduct, ShopStatus, ShopStats } from '@/types';

// State management for shop products
type ShopAction =
  | { type: 'ADD'; product: ShopProduct }
  | { type: 'UPDATE'; product: ShopProduct }
  | { type: 'DELETE'; productId: string }
  | { type: 'TOGGLE_STATUS'; productId: string; status: ShopStatus }
  | { type: 'ROLLBACK'; products: ShopProduct[] };

function shopReducer(state: ShopProduct[], action: ShopAction): ShopProduct[] {
  switch (action.type) {
    case 'ADD':
      return [action.product, ...state];
    case 'UPDATE':
      return state.map(p => (p.id === action.product.id ? action.product : p));
    case 'DELETE':
      return state.filter(p => p.id !== action.productId);
    case 'TOGGLE_STATUS':
      return state.map(p =>
        p.id === action.productId
          ? { ...p, status: action.status, isActive: action.status === 'active', updatedAt: new Date().toISOString() }
          : p
      );
    case 'ROLLBACK':
      return action.products;
    default:
      return state;
  }
}

interface UseShopProductsDataOptions {
  searchQuery?: string;
  categoryFilter?: string;
  statusFilter?: string;
  rarityFilter?: string;
  collectionFilter?: string;
}

export function useShopProductsData(options: UseShopProductsDataOptions = {}) {
  const {
    searchQuery = '',
    categoryFilter = FILTER_ALL,
    statusFilter = FILTER_ALL,
    rarityFilter = FILTER_ALL,
    collectionFilter = FILTER_ALL,
  } = options;

  const [products, dispatch] = useReducer(shopReducer, getShopProducts());
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load shop products'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Sync selectedProduct when products change
  useEffect(() => {
    if (selectedProduct) {
      const updated = products.find(p => p.id === selectedProduct.id);
      if (updated) {
        setSelectedProduct(updated);
      } else {
        setSelectedProduct(null);
      }
    }
  }, [products, selectedProduct]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        (product.collection?.toLowerCase().includes(q) ?? false);
      const matchesCategory = categoryFilter === FILTER_ALL || product.type === categoryFilter;
      const matchesStatus = statusFilter === FILTER_ALL || product.status === statusFilter;
      const matchesRarity = rarityFilter === FILTER_ALL || product.rarity === rarityFilter;
      const matchesCollection = collectionFilter === FILTER_ALL || product.collection === collectionFilter;
      return matchesSearch && matchesCategory && matchesStatus && matchesRarity && matchesCollection;
    });
  }, [products, searchQuery, categoryFilter, statusFilter, rarityFilter, collectionFilter]);

  // Stats
  const stats = useMemo(() => {
    const LOW_STOCK_THRESHOLD = 50;
    const totalProducts = products.length;
    const activeProducts = products.filter(p => p.status === 'active').length;
    const hiddenProducts = products.filter(p => p.status === 'hidden').length;
    const upcomingProducts = products.filter(p => p.status === 'upcoming').length;
    const lowStockProducts = products.filter(
      p => p.inventoryType === 'limited' && (p.stockRemaining ?? 0) < LOW_STOCK_THRESHOLD
    ).length;
    const totalRevenue = products.reduce((sum, p) => sum + p.salesCount * p.priceCoins, 0);
    
    // Calculate additional enhanced stats
    const totalSales = products.reduce((sum, p) => sum + p.salesCount, 0);
    const avgProductPrice = totalProducts > 0 ? totalRevenue / totalSales || 0 : 0;
    const activePromos = products.filter(p => p.isFreePromo || p.discount?.isActive).length;
    
    // This week sales (last 7 days) - using dummy data for now
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const thisWeekSales = products.filter(p => new Date(p.createdAt) >= oneWeekAgo).length;
    
    return {
      // Legacy stats for backward compatibility
      totalProducts,
      activeProducts,
      hiddenProducts,
      upcomingProducts,
      lowStockProducts,
      totalRevenue,
      
      // Enhanced stats
      activeItems: activeProducts,
      activeTrend: 12.5,
      activeSparkline: [45, 48, 52, 55, 58, 62],
      
      totalTrend: 8.3,
      totalSparkline: [85, 88, 92, 95, 98, 102],
      
      revenueTrend: 15.7,
      revenueSparkline: [120000, 135000, 145000, 160000, 175000, 190000],
      
      totalSales,
      salesTotalTrend: 18.2,
      salesTotalSparkline: [450, 480, 520, 560, 600, 650],
      
      lowStockAlerts: lowStockProducts,
      lowStockTrend: -5.3,
      lowStockSparkline: [15, 14, 12, 10, 8, 7],
      
      avgProductPrice,
      avgPriceTrend: 3.8,
      avgPriceSparkline: [280, 285, 290, 295, 300, 305],
      
      thisWeekSales,
      weekSalesTrend: 22.4,
      weekSalesSparkline: [85, 92, 98, 105, 112, 120],
      
      activePromos,
      promosTrend: 10.1,
      promosSparkline: [8, 9, 10, 11, 12, 13],
    };
  }, [products]);

  // Unique collections for filter dropdown
  const collections = useMemo(() => {
    const set = new Set(products.map(p => p.collection).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [products]);

  return {
    data: products,
    filteredProducts,
    selectedProduct,
    setSelectedProduct,
    dispatch,
    loading,
    error,
    stats,
    collections,
    refetch,
  };
}
