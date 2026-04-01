import { useState, useReducer, useEffect, useCallback } from 'react';
import { getBlogCategories, getBlogTags } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { BlogCategoryEntity, BlogTagEntity } from '@/types';

// ── Category reducer ──────────────────────────────────────────────────

export type BlogCategoryAction =
  | { type: 'ADD'; category: BlogCategoryEntity }
  | { type: 'UPDATE'; category: BlogCategoryEntity }
  | { type: 'DELETE'; categoryId: string }
  | { type: 'REORDER'; categories: BlogCategoryEntity[] }
  | { type: 'TOGGLE_FEATURED'; categoryId: string }
  | { type: 'ROLLBACK'; categories: BlogCategoryEntity[] };

function categoryReducer(state: BlogCategoryEntity[], action: BlogCategoryAction): BlogCategoryEntity[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.category, sortOrder: state.length }];
    case 'UPDATE':
      return state.map((c) => (c.id === action.category.id ? action.category : c));
    case 'DELETE':
      return state.filter((c) => c.id !== action.categoryId);
    case 'REORDER':
      return action.categories;
    case 'TOGGLE_FEATURED':
      return state.map((c) =>
        c.id === action.categoryId
          ? { ...c, featured: !c.featured, updatedAt: new Date().toISOString() }
          : c,
      );
    case 'ROLLBACK':
      return action.categories;
    default:
      return state;
  }
}

// ── Tag reducer ───────────────────────────────────────────────────────

export type BlogTagAction =
  | { type: 'ADD'; tag: BlogTagEntity }
  | { type: 'UPDATE'; tag: BlogTagEntity }
  | { type: 'DELETE'; tagId: string }
  | { type: 'ROLLBACK'; tags: BlogTagEntity[] };

function tagReducer(state: BlogTagEntity[], action: BlogTagAction): BlogTagEntity[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.tag];
    case 'UPDATE':
      return state.map((t) => (t.id === action.tag.id ? action.tag : t));
    case 'DELETE':
      return state.filter((t) => t.id !== action.tagId);
    case 'ROLLBACK':
      return action.tags;
    default:
      return state;
  }
}

// ── Hook ──────────────────────────────────────────────────────────────

export function useBlogTaxonomy() {
  const [categories, dispatchCategories] = useReducer(categoryReducer, getBlogCategories());
  const [tags, dispatchTags] = useReducer(tagReducer, getBlogTags());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load blog taxonomy'));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Derived: sorted categories
  const sortedCategories = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);

  // Derived: featured category slugs
  const featuredCategorySlugs = sortedCategories
    .filter((c) => c.featured)
    .map((c) => c.slug);

  // Derived: category names for dropdowns
  const categoryNames = sortedCategories.map((c) => c.name);

  // Derived: tag names for dropdowns
  const tagNames = [...tags].sort((a, b) => a.name.localeCompare(b.name)).map((t) => t.name);

  return {
    categories: sortedCategories,
    tags,
    dispatchCategories,
    dispatchTags,
    categoryNames,
    tagNames,
    featuredCategorySlugs,
    loading,
    error,
    refetch,
  };
}