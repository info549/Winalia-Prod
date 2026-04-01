import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { ShopProduct, ShopPrice, ShopDiscount, ShopPriceHistory, ShopPriceVisibility } from '@/types';
import type { HistoryAction } from '@/hooks/data/useShopPriceHistory';

interface UseShopPricingActionsOptions {
  products: ShopProduct[];
  priceHistory: ShopPriceHistory[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatchProducts: React.Dispatch<any>;
  dispatchHistory: React.Dispatch<HistoryAction>;
  adminName: string;
}

export function useShopPricingActions({
  products,
  priceHistory,
  dispatchProducts,
  dispatchHistory,
  adminName,
}: UseShopPricingActionsOptions) {
  const productAction = useOptimisticAction(dispatchProducts);
  const historyAction = useOptimisticAction<HistoryAction>(dispatchHistory);

  // ── Update multi-currency prices ────────────────────────────────────
  const updatePrices = useCallback(
    async (productId: string, newPrices: ShopPrice[]): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const now = new Date().toISOString();
      const wCoinsPrice = newPrices.find(pr => pr.currency === 'W-Coins');
      const updated: ShopProduct = {
        ...p,
        prices: newPrices,
        priceCoins: wCoinsPrice?.amount ?? p.priceCoins,
        updatedAt: now,
      };

      const success = await productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Prices Updated', message: `"${p.title}" prices updated across ${newPrices.length} currencies` },
        errorToast: { title: 'Price Update Failed', message: 'Failed to update prices' },
      });

      if (success) {
        for (const np of newPrices) {
          const oldPrice = p.prices.find(op => op.currency === np.currency);
          if (oldPrice && oldPrice.amount !== np.amount) {
            const entry: ShopPriceHistory = {
              id: `ph-${Date.now()}-${np.currency}`,
              productId,
              currency: np.currency,
              oldAmount: oldPrice.amount,
              newAmount: np.amount,
              changedBy: adminName,
              changedAt: now,
            };
            dispatchHistory({ type: 'APPEND', entry });
          }
        }
      }
      return success;
    },
    [products, productAction, dispatchHistory, adminName]
  );

  // ── Schedule / update discount ──────────────────────────────────────
  const scheduleDiscount = useCallback(
    async (productId: string, discount: ShopDiscount): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const updated: ShopProduct = { ...p, discount, updatedAt: new Date().toISOString() };
      return productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Discount Scheduled', message: `"${discount.label}" applied to "${p.title}"` },
        errorToast: { title: 'Discount Failed', message: 'Failed to schedule discount' },
      });
    },
    [products, productAction]
  );

  // ── Remove discount ─────────────────────────────────────────────────
  const removeDiscount = useCallback(
    async (productId: string): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const updated: ShopProduct = { ...p, discount: undefined, updatedAt: new Date().toISOString() };
      return productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Discount Removed', message: `Discount removed from "${p.title}"` },
        errorToast: { title: 'Remove Failed', message: 'Failed to remove discount' },
      });
    },
    [products, productAction]
  );

  // ── Toggle free promo ───────────────────────────────────────────────
  const toggleFreePromo = useCallback(
    async (productId: string, isFree: boolean, reason?: string): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const now = new Date().toISOString();
      const updated: ShopProduct = {
        ...p,
        isFreePromo: isFree,
        freePromoReason: isFree ? reason : undefined,
        updatedAt: now,
      };
      const success = await productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: {
          title: isFree ? 'Free Promo Enabled' : 'Free Promo Disabled',
          message: isFree ? `"${p.title}" is now free` : `"${p.title}" pricing restored`,
        },
        errorToast: { title: 'Promo Toggle Failed', message: 'Failed to toggle free promo' },
      });
      if (success && isFree) {
        const wCoins = p.prices.find(pr => pr.currency === 'W-Coins');
        if (wCoins && wCoins.amount > 0) {
          dispatchHistory({
            type: 'APPEND',
            entry: {
              id: `ph-${Date.now()}-promo`,
              productId,
              currency: 'W-Coins',
              oldAmount: wCoins.amount,
              newAmount: 0,
              changedBy: adminName,
              changedAt: now,
              discountApplied: `Free Promo — ${reason ?? 'No reason'}`,
            },
          });
        }
      }
      return success;
    },
    [products, productAction, dispatchHistory, adminName]
  );

  // ── Update price visibility ─────────────────────────────────────────
  const updatePriceVisibility = useCallback(
    async (productId: string, visibility: ShopPriceVisibility): Promise<boolean> => {
      const p = products.find(pr => pr.id === productId);
      if (!p) return false;
      const updated: ShopProduct = { ...p, priceVisibility: visibility, updatedAt: new Date().toISOString() };
      return productAction.run({
        optimistic: { type: 'UPDATE', product: updated },
        rollback: { type: 'ROLLBACK', products: [...products] },
        toast: { title: 'Visibility Updated', message: `"${p.title}" price visibility set to ${visibility}` },
        errorToast: { title: 'Update Failed', message: 'Failed to update visibility' },
      });
    },
    [products, productAction]
  );

  return {
    updatePrices,
    scheduleDiscount,
    removeDiscount,
    toggleFreePromo,
    updatePriceVisibility,
    isSubmitting: productAction.isSubmitting,
    error: productAction.error,
  };
}
