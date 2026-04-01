import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { ShopProduct, ShopStatus } from '@/types';

interface UseShopProductActionsOptions {
  products: ShopProduct[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatch: React.Dispatch<any>;
}

export function useShopProductActions({ products, dispatch }: UseShopProductActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction(dispatch);

  const createProduct = useCallback(
    async (product: ShopProduct): Promise<boolean> => {
      return run({
        optimistic: { type: 'ADD', product },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Product Created', message: `"${product.title}" has been created` },
        errorToast: { title: 'Create Failed', message: 'Failed to create product' },
      });
    },
    [run, products]
  );

  const editProduct = useCallback(
    async (product: ShopProduct): Promise<boolean> => {
      return run({
        optimistic: { type: 'UPDATE', product },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Product Updated', message: `"${product.title}" has been updated` },
        errorToast: { title: 'Update Failed', message: 'Failed to update product' },
      });
    },
    [run, products]
  );

  const deleteProduct = useCallback(
    async (productId: string): Promise<boolean> => {
      const product = products.find(p => p.id === productId);
      return run({
        optimistic: { type: 'DELETE', productId },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Product Deleted', message: `"${product?.title ?? 'Product'}" has been deleted` },
        errorToast: { title: 'Delete Failed', message: 'Failed to delete product' },
      });
    },
    [run, products]
  );

  const toggleStatus = useCallback(
    async (productId: string, status: ShopStatus): Promise<boolean> => {
      return run({
        optimistic: { type: 'TOGGLE_STATUS', productId, status },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Status Updated', message: `Product status changed to ${status}` },
        errorToast: { title: 'Status Update Failed', message: 'Failed to update product status' },
      });
    },
    [run, products]
  );

  const duplicateProduct = useCallback(
    async (productId: string): Promise<boolean> => {
      const source = products.find(p => p.id === productId);
      if (!source) return false;
      const now = new Date().toISOString();
      const duplicate: ShopProduct = {
        ...source,
        id: `${source.id}-copy-${Date.now()}`,
        title: `${source.title} (Copy)`,
        status: 'hidden',
        isActive: false,
        salesCount: 0,
        ownershipCount: 0,
        createdAt: now,
        updatedAt: now,
      };
      return run({
        optimistic: { type: 'ADD', product: duplicate },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Product Duplicated', message: `"${source.title}" has been duplicated` },
        errorToast: { title: 'Duplicate Failed', message: 'Failed to duplicate product' },
      });
    },
    [run, products]
  );

  return {
    createProduct,
    editProduct,
    deleteProduct,
    toggleStatus,
    duplicateProduct,
    isSubmitting,
    error,
  };
}
