import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { ShopProduct, ShopOwnership } from '@/types';
import type { OwnershipAction } from '@/hooks/data/useShopInventoryData';

interface UseShopInventoryActionsOptions {
  products: ShopProduct[];
  ownerships: ShopOwnership[];
  /** Dispatch into the shared product reducer (from useShopProductsData) */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatchProducts: React.Dispatch<any>;
  dispatchOwnerships: React.Dispatch<OwnershipAction>;
}

export function useShopInventoryActions({
  products,
  ownerships,
  dispatchProducts,
  dispatchOwnerships,
}: UseShopInventoryActionsOptions) {
  const { addToast } = useToast();
  const productAction = useOptimisticAction(dispatchProducts);
  const ownershipAction = useOptimisticAction<OwnershipAction>(dispatchOwnerships);

  // ── Adjust stock (delta can be positive or negative) ────────────────
  const adjustStock = useCallback(
    async (productId: string, delta: number): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const newRemaining = Math.max(0, (p.stockRemaining ?? 0) + delta);
      const updated: ShopProduct = {
        ...p,
        stockRemaining: newRemaining,
        updatedAt: new Date().toISOString(),
      };
      // Auto-disable if stock hits 0 and autoDisableOnSellout is true
      if (newRemaining === 0 && p.autoDisableOnSellout) {
        updated.status = 'hidden';
        updated.isActive = false;
      }
      const success = await productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: {
          title: newRemaining === 0 && p.autoDisableOnSellout ? 'Sold Out — Auto-Disabled' : 'Stock Adjusted',
          message: newRemaining === 0 && p.autoDisableOnSellout
            ? `"${p.title}" is now sold out and has been hidden automatically.`
            : `"${p.title}" stock adjusted by ${delta > 0 ? '+' : ''}${delta}. Remaining: ${newRemaining}`,
        },
        errorToast: { title: 'Adjust Failed', message: 'Failed to adjust stock' },
      });
      return success;
    },
    [products, productAction]
  );

  // ── Restock (set stock to a specific value) ─────────────────────────
  const restock = useCallback(
    async (productId: string, newStock: number): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const updated: ShopProduct = {
        ...p,
        stockRemaining: newStock,
        stockTotal: Math.max(p.stockTotal ?? 0, newStock + p.salesCount),
        updatedAt: new Date().toISOString(),
      };
      return productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Restocked', message: `"${p.title}" restocked to ${newStock} units` },
        errorToast: { title: 'Restock Failed', message: 'Failed to restock product' },
      });
    },
    [products, productAction]
  );

  // ── Toggle auto-disable on sellout ──────────────────────────────────
  const toggleAutoDisable = useCallback(
    async (productId: string): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const updated: ShopProduct = {
        ...p,
        autoDisableOnSellout: !p.autoDisableOnSellout,
        updatedAt: new Date().toISOString(),
      };
      return productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: {
          title: 'Auto-Disable Updated',
          message: `"${p.title}" auto-disable on sellout ${updated.autoDisableOnSellout ? 'enabled' : 'disabled'}`,
        },
        errorToast: { title: 'Update Failed', message: 'Failed to toggle auto-disable' },
      });
    },
    [products, productAction]
  );

  // ── Force-disable product ───────────────────────────────────────────
  const forceDisable = useCallback(
    async (productId: string): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const updated: ShopProduct = {
        ...p,
        status: 'hidden',
        isActive: false,
        updatedAt: new Date().toISOString(),
      };
      return productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Product Disabled', message: `"${p.title}" has been force-disabled` },
        errorToast: { title: 'Disable Failed', message: 'Failed to disable product' },
      });
    },
    [products, productAction]
  );

  // ── Revoke ownership ────────────────────────────────────────────────
  const revokeOwnership = useCallback(
    async (ownershipId: string): Promise<boolean> => {
      const o = ownerships.find(ow => ow.id === ownershipId);
      return ownershipAction.run({
        optimistic: { type: 'REVOKE', ownershipId },
        rollback: { type: 'ROLLBACK', ownerships: [...ownerships] },
        toast: { title: 'Ownership Revoked', message: `Ownership for "${o?.productName ?? 'item'}" revoked from ${o?.username ?? 'user'}` },
        errorToast: { title: 'Revoke Failed', message: 'Failed to revoke ownership' },
      });
    },
    [ownerships, ownershipAction]
  );

  // ── Resend asset (fire-and-forget, no state change) ─────────────────
  const resendAsset = useCallback(
    async (ownershipId: string): Promise<boolean> => {
      const o = ownerships.find(ow => ow.id === ownershipId);
      const result = await simulateApi({ delay: apiDefaults.actionDelay });
      if (result.success) {
        addToast({ type: 'success', title: 'Asset Resent', message: `Asset resent to ${o?.username ?? 'user'}` });
        return true;
      }
      addToast({ type: 'error', title: 'Resend Failed', message: result.error || 'Failed to resend asset' });
      return false;
    },
    [ownerships, addToast]
  );

  return {
    adjustStock,
    restock,
    toggleAutoDisable,
    forceDisable,
    revokeOwnership,
    resendAsset,
    isProductSubmitting: productAction.isSubmitting,
    productError: productAction.error,
    isOwnershipSubmitting: ownershipAction.isSubmitting,
    ownershipError: ownershipAction.error,
  };
}
