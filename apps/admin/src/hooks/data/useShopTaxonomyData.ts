import { useState, useReducer, useEffect, useCallback } from 'react';
import { getShopCategories, getShopCollections } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { ShopCategory, ShopCollection } from '@/types';

// ── Category reducer ──────────────────────────────────────────────────

type CategoryAction =
  | { type: 'ADD'; category: ShopCategory }
  | { type: 'UPDATE'; category: ShopCategory }
  | { type: 'DELETE'; categoryId: string }
  | { type: 'REORDER'; categories: ShopCategory[] }
  | { type: 'ROLLBACK'; categories: ShopCategory[] };

function categoryReducer(state: ShopCategory[], action: CategoryAction): ShopCategory[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.category, sortOrder: state.length }];
    case 'UPDATE':
      return state.map(c => (c.id === action.category.id ? action.category : c));
    case 'DELETE':
      return state.filter(c => c.id !== action.categoryId);
    case 'REORDER':
      return action.categories;
    case 'ROLLBACK':
      return action.categories;
    default:
      return state;
  }
}

// ── Collection reducer ────────────────────────────────────────────────

type CollectionAction =
  | { type: 'ADD'; collection: ShopCollection }
  | { type: 'UPDATE'; collection: ShopCollection }
  | { type: 'DELETE'; collectionId: string }
  | { type: 'REORDER'; collections: ShopCollection[] }
  | { type: 'TOGGLE_FEATURED'; collectionId: string }
  | { type: 'ROLLBACK'; collections: ShopCollection[] };

function collectionReducer(state: ShopCollection[], action: CollectionAction): ShopCollection[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.collection, sortOrder: state.length }];
    case 'UPDATE':
      return state.map(c => (c.id === action.collection.id ? action.collection : c));
    case 'DELETE':
      return state.filter(c => c.id !== action.collectionId);
    case 'REORDER':
      return action.collections;
    case 'TOGGLE_FEATURED':
      return state.map(c =>
        c.id === action.collectionId
          ? { ...c, featured: !c.featured, updatedAt: new Date().toISOString() }
          : c
      );
    case 'ROLLBACK':
      return action.collections;
    default:
      return state;
  }
}

export type { CategoryAction, CollectionAction };

export function useShopTaxonomyData() {
  const [categories, dispatchCategories] = useReducer(categoryReducer, getShopCategories());
  const [collections, dispatchCollections] = useReducer(collectionReducer, getShopCollections());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load shop taxonomy'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Derived: category names for filter dropdowns
  const categoryNames = categories
    .filter(c => c.status === 'active')
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(c => c.name);

  // Derived: collection names for filter dropdowns
  const collectionNames = collections
    .filter(c => c.status === 'active')
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(c => c.name);

  // Enhanced category stats
  const categoryStats = {
    totalCategories: categories.length,
    totalTrend: 5.2,
    totalSparkline: [8, 9, 10, 11, 12, 13],
    activeCategories: categories.filter(c => c.status === 'active').length,
    activeTrend: 8.3,
    activeSparkline: [6, 7, 8, 9, 10, 11],
    productsPerCategory: categories.length > 0 
      ? categories.reduce((sum, c) => sum + c.productCount, 0) / categories.length 
      : 0,
    productsPerCategoryTrend: 3.5,
    productsPerCategorySparkline: [12, 13, 14, 15, 16, 17],
    mostPopularCategory: categories.length > 0
      ? categories.reduce((max, c) => c.productCount > max.productCount ? c : max, categories[0]).name
      : 'N/A',
    mostPopularCount: categories.length > 0
      ? Math.max(...categories.map(c => c.productCount))
      : 0,
    mostPopularTrend: 12.5,
    mostPopularSparkline: [45, 50, 55, 60, 65, 70],
    recentlyAdded: categories.filter(c => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(c.createdAt) >= weekAgo;
    }).length,
    recentlyAddedTrend: 15.7,
    recentlyAddedSparkline: [1, 2, 2, 3, 4, 5],
    emptyCategories: categories.filter(c => c.productCount === 0).length,
    emptyTrend: -12.4,
    emptySparkline: [5, 4, 4, 3, 2, 2],
  };

  // Enhanced collection stats
  const collectionStats = {
    totalCollections: collections.length,
    totalTrend: 6.8,
    totalSparkline: [10, 11, 12, 13, 14, 15],
    featuredCollections: collections.filter(c => c.featured).length,
    featuredTrend: 10.2,
    featuredSparkline: [3, 3, 4, 4, 5, 5],
    activeCollections: collections.filter(c => c.status === 'active').length,
    activeTrend: 7.5,
    activeSparkline: [8, 9, 10, 11, 12, 13],
    productsInCollections: collections.reduce((sum, c) => sum + c.productCount, 0),
    productsInCollectionsTrend: 12.3,
    productsInCollectionsSparkline: [45, 50, 55, 60, 65, 70],
    limitedTimeCollections: collections.filter(c => c.timeframe).length,
    limitedTimeTrend: 5.0,
    limitedTimeSparkline: [2, 2, 3, 3, 4, 4],
    avgCollectionSize: collections.length > 0
      ? collections.reduce((sum, c) => sum + c.productCount, 0) / collections.length
      : 0,
    avgCollectionSizeTrend: 4.2,
    avgCollectionSizeSparkline: [8, 9, 10, 11, 12, 13],
  };

  return {
    categories,
    collections,
    dispatchCategories,
    dispatchCollections,
    categoryNames,
    collectionNames,
    categoryStats,
    collectionStats,
    loading,
    error,
    refetch,
  };
}
