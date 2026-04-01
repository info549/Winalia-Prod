import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { ShopCategory, ShopCollection } from '@/types';
import type { CategoryAction, CollectionAction } from '@/hooks/data/useShopTaxonomyData';

interface UseShopTaxonomyActionsOptions {
  categories: ShopCategory[];
  collections: ShopCollection[];
  dispatchCategories: React.Dispatch<CategoryAction>;
  dispatchCollections: React.Dispatch<CollectionAction>;
}

export function useShopTaxonomyActions({
  categories,
  collections,
  dispatchCategories,
  dispatchCollections,
}: UseShopTaxonomyActionsOptions) {
  const catAction = useOptimisticAction<CategoryAction>(dispatchCategories);
  const colAction = useOptimisticAction<CollectionAction>(dispatchCollections);

  // ── Category actions ──────────────────────────────────────────────

  const createCategory = useCallback(
    async (category: ShopCategory): Promise<boolean> => {
      return catAction.run({
        optimistic: { type: 'ADD', category },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Category Created', message: `"${category.name}" has been created` },
        errorToast: { title: 'Create Failed', message: 'Failed to create category' },
      });
    },
    [catAction, categories]
  );

  const editCategory = useCallback(
    async (category: ShopCategory): Promise<boolean> => {
      return catAction.run({
        optimistic: { type: 'UPDATE', category },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Category Updated', message: `"${category.name}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update category' },
      });
    },
    [catAction, categories]
  );

  const deleteCategory = useCallback(
    async (categoryId: string): Promise<boolean> => {
      const cat = categories.find(c => c.id === categoryId);
      return catAction.run({
        optimistic: { type: 'DELETE', categoryId },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Category Deleted', message: `"${cat?.name ?? 'Category'}" has been deleted` },
        errorToast: { title: 'Delete Failed', message: 'Failed to delete category' },
      });
    },
    [catAction, categories]
  );

  const reorderCategories = useCallback(
    async (reordered: ShopCategory[]): Promise<boolean> => {
      const updated = reordered.map((c, i) => ({ ...c, sortOrder: i, updatedAt: new Date().toISOString() }));
      return catAction.run({
        optimistic: { type: 'REORDER', categories: updated },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Order Saved', message: 'Category ordering has been updated' },
        errorToast: { title: 'Reorder Failed', message: 'Failed to save category ordering' },
      });
    },
    [catAction, categories]
  );

  // ── Collection actions ────────────────────────────────────────────

  const createCollection = useCallback(
    async (collection: ShopCollection): Promise<boolean> => {
      return colAction.run({
        optimistic: { type: 'ADD', collection },
        rollback: { type: 'ROLLBACK', collections: [...collections] },
        toast: { title: 'Collection Created', message: `"${collection.name}" has been created` },
        errorToast: { title: 'Create Failed', message: 'Failed to create collection' },
      });
    },
    [colAction, collections]
  );

  const editCollection = useCallback(
    async (collection: ShopCollection): Promise<boolean> => {
      return colAction.run({
        optimistic: { type: 'UPDATE', collection },
        rollback: { type: 'ROLLBACK', collections: [...collections] },
        toast: { title: 'Collection Updated', message: `"${collection.name}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update collection' },
      });
    },
    [colAction, collections]
  );

  const deleteCollection = useCallback(
    async (collectionId: string): Promise<boolean> => {
      const col = collections.find(c => c.id === collectionId);
      return colAction.run({
        optimistic: { type: 'DELETE', collectionId },
        rollback: { type: 'ROLLBACK', collections: [...collections] },
        toast: { title: 'Collection Deleted', message: `"${col?.name ?? 'Collection'}" has been deleted` },
        errorToast: { title: 'Delete Failed', message: 'Failed to delete collection' },
      });
    },
    [colAction, collections]
  );

  const reorderCollections = useCallback(
    async (reordered: ShopCollection[]): Promise<boolean> => {
      const updated = reordered.map((c, i) => ({ ...c, sortOrder: i, updatedAt: new Date().toISOString() }));
      return colAction.run({
        optimistic: { type: 'REORDER', collections: updated },
        rollback: { type: 'ROLLBACK', collections: [...collections] },
        toast: { title: 'Order Saved', message: 'Collection ordering has been updated' },
        errorToast: { title: 'Reorder Failed', message: 'Failed to save collection ordering' },
      });
    },
    [colAction, collections]
  );

  const toggleFeatured = useCallback(
    async (collectionId: string): Promise<boolean> => {
      const col = collections.find(c => c.id === collectionId);
      return colAction.run({
        optimistic: { type: 'TOGGLE_FEATURED', collectionId },
        rollback: { type: 'ROLLBACK', collections: [...collections] },
        toast: { title: 'Featured Updated', message: `"${col?.name ?? 'Collection'}" featured status toggled` },
        errorToast: { title: 'Update Failed', message: 'Failed to toggle featured status' },
      });
    },
    [colAction, collections]
  );

  const updateCoverImage = useCallback(
    async (collectionId: string, coverImage: string): Promise<boolean> => {
      const col = collections.find(c => c.id === collectionId);
      if (!col) return false;
      return colAction.run({
        optimistic: { type: 'UPDATE', collection: { ...col, coverImage, updatedAt: new Date().toISOString() } },
        rollback: { type: 'ROLLBACK', collections: [...collections] },
        toast: { title: 'Cover Updated', message: `Cover art for "${col.name}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update cover art' },
      });
    },
    [colAction, collections]
  );

  return {
    // Category
    createCategory,
    editCategory,
    deleteCategory,
    reorderCategories,
    isCategorySubmitting: catAction.isSubmitting,
    categoryError: catAction.error,
    // Collection
    createCollection,
    editCollection,
    deleteCollection,
    reorderCollections,
    toggleFeatured,
    updateCoverImage,
    isCollectionSubmitting: colAction.isSubmitting,
    collectionError: colAction.error,
  };
}
