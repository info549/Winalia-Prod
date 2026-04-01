import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { BlogCategoryEntity, BlogTagEntity } from '@/types';
import type { BlogCategoryAction, BlogTagAction } from '@/hooks/data/useBlogTaxonomy';

interface UseBlogTaxonomyActionsOptions {
  categories: BlogCategoryEntity[];
  tags: BlogTagEntity[];
  dispatchCategories: React.Dispatch<BlogCategoryAction>;
  dispatchTags: React.Dispatch<BlogTagAction>;
}

export function useBlogTaxonomyActions({
  categories,
  tags,
  dispatchCategories,
  dispatchTags,
}: UseBlogTaxonomyActionsOptions) {
  const catAction = useOptimisticAction<BlogCategoryAction>(dispatchCategories);
  const tagAction = useOptimisticAction<BlogTagAction>(dispatchTags);

  // ── Category actions ──────────────────────────────────────────────

  const createCategory = useCallback(
    async (category: BlogCategoryEntity): Promise<boolean> => {
      return catAction.run({
        optimistic: { type: 'ADD', category },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Category Created', message: `"${category.name}" has been created` },
        errorToast: { title: 'Create Failed', message: 'Failed to create category' },
      });
    },
    [catAction, categories],
  );

  const editCategory = useCallback(
    async (category: BlogCategoryEntity): Promise<boolean> => {
      return catAction.run({
        optimistic: { type: 'UPDATE', category },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Category Updated', message: `"${category.name}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update category' },
      });
    },
    [catAction, categories],
  );

  const deleteCategory = useCallback(
    async (categoryId: string): Promise<boolean> => {
      const cat = categories.find((c) => c.id === categoryId);
      return catAction.run({
        optimistic: { type: 'DELETE', categoryId },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Category Deleted', message: `"${cat?.name ?? 'Category'}" has been deleted` },
        errorToast: { title: 'Delete Failed', message: 'Failed to delete category' },
      });
    },
    [catAction, categories],
  );

  const reorderCategories = useCallback(
    async (reordered: BlogCategoryEntity[]): Promise<boolean> => {
      const updated = reordered.map((c, i) => ({ ...c, sortOrder: i, updatedAt: new Date().toISOString() }));
      return catAction.run({
        optimistic: { type: 'REORDER', categories: updated },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Order Saved', message: 'Category ordering has been updated' },
        errorToast: { title: 'Reorder Failed', message: 'Failed to save category ordering' },
      });
    },
    [catAction, categories],
  );

  const toggleFeatured = useCallback(
    async (categoryId: string): Promise<boolean> => {
      const cat = categories.find((c) => c.id === categoryId);
      return catAction.run({
        optimistic: { type: 'TOGGLE_FEATURED', categoryId },
        rollback: { type: 'ROLLBACK', categories: [...categories] },
        toast: { title: 'Featured Updated', message: `"${cat?.name ?? 'Category'}" featured status toggled` },
        errorToast: { title: 'Update Failed', message: 'Failed to toggle featured status' },
      });
    },
    [catAction, categories],
  );

  // ── Tag actions ─────────────────────────────────────────────────

  const createTag = useCallback(
    async (tag: BlogTagEntity): Promise<boolean> => {
      return tagAction.run({
        optimistic: { type: 'ADD', tag },
        rollback: { type: 'ROLLBACK', tags: [...tags] },
        toast: { title: 'Tag Created', message: `"${tag.name}" has been created` },
        errorToast: { title: 'Create Failed', message: 'Failed to create tag' },
      });
    },
    [tagAction, tags],
  );

  const editTag = useCallback(
    async (tag: BlogTagEntity): Promise<boolean> => {
      return tagAction.run({
        optimistic: { type: 'UPDATE', tag },
        rollback: { type: 'ROLLBACK', tags: [...tags] },
        toast: { title: 'Tag Updated', message: `"${tag.name}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update tag' },
      });
    },
    [tagAction, tags],
  );

  const deleteTag = useCallback(
    async (tagId: string): Promise<boolean> => {
      const t = tags.find((tg) => tg.id === tagId);
      return tagAction.run({
        optimistic: { type: 'DELETE', tagId },
        rollback: { type: 'ROLLBACK', tags: [...tags] },
        toast: { title: 'Tag Deleted', message: `"${t?.name ?? 'Tag'}" has been deleted` },
        errorToast: { title: 'Delete Failed', message: 'Failed to delete tag' },
      });
    },
    [tagAction, tags],
  );

  return {
    // Category
    createCategory,
    editCategory,
    deleteCategory,
    reorderCategories,
    toggleFeatured,
    isCategorySubmitting: catAction.isSubmitting,
    categoryError: catAction.error,
    // Tag
    createTag,
    editTag,
    deleteTag,
    isTagSubmitting: tagAction.isSubmitting,
    tagError: tagAction.error,
  };
}
