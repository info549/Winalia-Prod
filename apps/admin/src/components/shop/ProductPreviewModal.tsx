'use client';

import React from 'react';
import { ModalShell } from '@/components/common/ModalShell';
import { getPreviewProps } from '@/lib/shop/preview';
import type { ShopProduct } from '@/types';

interface ProductPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
}

export function ProductPreviewModal({ isOpen, onClose, product }: ProductPreviewModalProps) {
  if (!product) return null;

  const preview = getPreviewProps(product);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={`Preview: ${preview.title}`}
      description="This is how the product appears to users in the shop."
      size="md"
    >
      <div className="space-y-5">
        {/* Card preview */}
        <div className={`rounded-2xl p-6 ${preview.bgClassName} border border-border-color`}>
          <div className="flex flex-col items-center text-center gap-4">
            {/* Image / color swatch */}
            {preview.imageUrl ? (
              <div className="w-32 h-32 rounded-xl overflow-hidden bg-surface shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview.imageUrl} alt={preview.title} className="w-full h-full object-cover" />
              </div>
            ) : preview.colorHex ? (
              <div
                className="w-32 h-32 rounded-xl shadow-lg border border-white/20"
                style={{ backgroundColor: preview.colorHex }}
              />
            ) : (
              <div className="w-32 h-32 rounded-xl bg-surface-hover flex items-center justify-center text-text-color-muted text-sm">
                No preview
              </div>
            )}

            {/* Title + badges */}
            <div>
              <h3 className="text-xl font-bold text-text-color">{preview.title}</h3>
              {preview.effectLabel && (
                <p className="text-sm text-text-color-secondary mt-0.5 italic">{preview.effectLabel}</p>
              )}
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="inline-flex px-2.5 py-1 text-xs font-medium rounded-full bg-surface border border-border-color text-text-color-secondary">
                  {preview.typeLabel}
                </span>
                {preview.rarityBadge && (
                  <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${preview.rarityBadge.className}`}>
                    {preview.rarityBadge.label}
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="px-5 py-2.5 rounded-xl bg-surface border border-border-color">
              <p className="text-lg font-bold text-brand-600 dark:text-brand-400">{preview.priceLabel}</p>
            </div>
          </div>
        </div>

        {/* Product details */}
        <div className="rounded-xl border border-border-color bg-surface p-4 space-y-3">
          <h4 className="text-sm font-semibold text-text-color">Product Details</h4>
          <p className="text-sm text-text-color-secondary">{preview.subtitle}</p>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border-color">
            <div>
              <p className="text-xs text-text-color-muted">Status</p>
              <p className="text-sm font-medium text-text-color capitalize">{product.status}</p>
            </div>
            <div>
              <p className="text-xs text-text-color-muted">Inventory</p>
              <p className="text-sm font-medium text-text-color">
                {product.inventoryType === 'limited'
                  ? `${product.stockRemaining ?? 0} / ${product.stockTotal ?? 0}`
                  : 'Unlimited'}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-color-muted">Total Sales</p>
              <p className="text-sm font-medium text-text-color">{product.salesCount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-text-color-muted">Collection</p>
              <p className="text-sm font-medium text-text-color">{product.collection || '—'}</p>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
