'use client';

import React, { useState, useMemo } from 'react';
import { Package, AlertTriangle, XCircle, Users, Eye, EyeOff } from 'lucide-react';
import { GridWrapper } from '@/components/common/GridWrapper';
import { StatCard } from '@/components/common/StatCard';
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from '@/components/common';
import { EnhancedInventoryStats } from './EnhancedInventoryStats';
import { TableShell, TableHeader, TableHeadCell, TableBody, TableRow, TableCell } from '@/components/common/TableShell';
import { AdjustModal, OwnersModal } from './InventoryModals';
import type { ShopProduct, ShopOwnership, ShopInventoryStats } from '@/types';

function stockPill(r: number, t: number) {
  if (r === 0) return 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300';
  if (t > 0 && r / t <= 0.1) return 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300';
  return 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300';
}
function stockLabel(r: number) { return r === 0 ? 'Sold Out' : r <= 10 ? 'Low Stock' : 'In Stock'; }

interface Props {
  products: ShopProduct[];
  limitedProducts: ShopProduct[];
  lowStockAlerts: ShopProduct[];
  soldOutItems: ShopProduct[];
  stats: ShopInventoryStats;
  enhancedStats: any;
  ownerships: ShopOwnership[];
  getOwnershipsByProduct: (id: string) => ShopOwnership[];
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onAdjustStock: (id: string, d: number) => Promise<boolean>;
  onRestock: (id: string, s: number) => Promise<boolean>;
  onToggleAutoDisable: (id: string) => Promise<boolean>;
  onForceDisable: (id: string) => Promise<boolean>;
  onRevokeOwnership: (id: string) => Promise<boolean>;
  onResendAsset: (id: string) => Promise<boolean>;
  isProductSubmitting: boolean;
  isOwnershipSubmitting: boolean;
  productError: Error | null;
  ownershipError: Error | null;
}

export function ShopInventorySection(p: Props) {
  const [stockProduct, setStockProduct] = useState<ShopProduct | null>(null);
  const [ownersProduct, setOwnersProduct] = useState<ShopProduct | null>(null);

  const ownersList = useMemo(
    () => ownersProduct ? p.getOwnershipsByProduct(ownersProduct.id) : [],
    [ownersProduct, p]
  );

  return (
    <div className="space-y-6">
      {p.error && <ErrorBanner message={p.error.message} onRetry={p.onRefetch} />}
      {p.productError && <ErrorBanner message={p.productError.message} variant="warning" onDismiss={() => {}} />}
      {p.ownershipError && <ErrorBanner message={p.ownershipError.message} variant="warning" onDismiss={() => {}} />}

      {p.loading ? <SkeletonStatGrid count={6} /> : <EnhancedInventoryStats stats={p.enhancedStats} />}

      {/* Inventory table */}
      <div className="hidden sm:block">
        <TableShell>
          <TableHeader>
            <TableHeadCell>Product</TableHeadCell>
            <TableHeadCell>Stock</TableHeadCell>
            <TableHeadCell>Sold</TableHeadCell>
            <TableHeadCell>Owners</TableHeadCell>
            <TableHeadCell>Status</TableHeadCell>
            <TableHeadCell>Auto-Disable</TableHeadCell>
            <TableHeadCell className="text-right">Actions</TableHeadCell>
          </TableHeader>
          <TableBody>
            {p.limitedProducts.length === 0 ? (
              <tr><td colSpan={7} className="px-6 py-12 text-center text-sm text-text-color-secondary">No limited inventory products.</td></tr>
            ) : p.limitedProducts.map(prod => {
              const rem = prod.stockRemaining ?? 0;
              const tot = prod.stockTotal ?? 0;
              return (
                <TableRow key={prod.id}>
                  <TableCell>
                    <div className="min-w-0">
                      <p className="font-medium text-text-color truncate max-w-[180px]">{prod.title}</p>
                      <p className="text-xs text-text-color-muted">{prod.rarity ?? prod.type}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{rem}</span>
                    <span className="text-text-color-muted text-xs ml-1">/ {tot}</span>
                  </TableCell>
                  <TableCell><span className="font-medium">{prod.salesCount}</span></TableCell>
                  <TableCell><span className="font-medium">{prod.ownershipCount}</span></TableCell>
                  <TableCell>
                    <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${stockPill(rem, tot)}`}>
                      {stockLabel(rem)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => p.onToggleAutoDisable(prod.id)}
                      disabled={p.isProductSubmitting}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 ${prod.autoDisableOnSellout ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                      aria-label={`Toggle auto-disable for ${prod.title}`}
                    >
                      <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${prod.autoDisableOnSellout ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setStockProduct(prod)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors" aria-label="Adjust stock">
                        <Package className="w-4 h-4" />
                      </button>
                      <button onClick={() => setOwnersProduct(prod)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color hover:bg-surface-hover transition-colors" aria-label="View owners">
                        <Eye className="w-4 h-4" />
                      </button>
                      {prod.status === 'active' && (
                        <button onClick={() => p.onForceDisable(prod.id)} disabled={p.isProductSubmitting} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors" aria-label="Force disable">
                          <EyeOff className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </TableShell>
      </div>

      {/* Mobile cards for limited products */}
      <div className="sm:hidden space-y-3">
        {p.limitedProducts.map(prod => {
          const rem = prod.stockRemaining ?? 0;
          const tot = prod.stockTotal ?? 0;
          return (
            <div key={prod.id} className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="font-medium text-text-color truncate">{prod.title}</p>
                  <p className="text-xs text-text-color-muted">{prod.rarity ?? prod.type}</p>
                </div>
                <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${stockPill(rem, tot)}`}>{stockLabel(rem)}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div><span className="text-text-color-secondary text-xs">Stock</span><p className="font-medium">{rem}/{tot}</p></div>
                <div><span className="text-text-color-secondary text-xs">Sold</span><p className="font-medium">{prod.salesCount}</p></div>
                <div><span className="text-text-color-secondary text-xs">Owners</span><p className="font-medium">{prod.ownershipCount}</p></div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border-color">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-text-color-secondary">Auto-disable</span>
                  <button onClick={() => p.onToggleAutoDisable(prod.id)} disabled={p.isProductSubmitting} className={`relative inline-flex h-5 w-9 items-center rounded-full ${prod.autoDisableOnSellout ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'}`} aria-label="Toggle auto-disable">
                    <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${prod.autoDisableOnSellout ? 'translate-x-4' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setStockProduct(prod)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-brand-600" aria-label="Adjust stock"><Package className="w-4 h-4" /></button>
                  <button onClick={() => setOwnersProduct(prod)} className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color" aria-label="View owners"><Eye className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      <AdjustModal isOpen={!!stockProduct} onClose={() => setStockProduct(null)} product={stockProduct} onAdjust={p.onAdjustStock} onRestock={p.onRestock} busy={p.isProductSubmitting} />
      <OwnersModal isOpen={!!ownersProduct} onClose={() => setOwnersProduct(null)} product={ownersProduct} ownerships={ownersList} onRevoke={p.onRevokeOwnership} onResend={p.onResendAsset} busy={p.isOwnershipSubmitting} />
    </div>
  );
}
