'use client';

import React from 'react';
import { Coins, Sticker, TrendingUp, DollarSign, Calendar, Edit2, Package } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface TokenStickerPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

export function TokenStickerPreview({ isOpen, onClose, product, onEdit }: TokenStickerPreviewProps) {
  if (!product) return null;

  const isToken = product.type === 'token';
  const Icon = isToken ? Coins : Sticker;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={`${isToken ? 'Token' : 'Sticker'} Preview`}
      size="lg"
      footer={
        <div className="flex items-center justify-end gap-3 w-full">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors"
          >
            Close
          </button>
          {onEdit && (
            <button
              onClick={() => {
                onClose();
                onEdit();
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit {isToken ? 'Token' : 'Sticker'}
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Item Display */}
        <div className="flex flex-col items-center">
          {product.imageUrl ? (
            <div className="w-48 h-48 rounded-2xl overflow-hidden bg-surface-hover border-2 border-border-color shadow-lg">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-48 h-48 rounded-2xl bg-surface-hover border-2 border-border-color flex items-center justify-center">
              <Icon className="w-24 h-24 text-text-color-muted" />
            </div>
          )}
          
          {/* Type Badge */}
          <div className={`mt-4 px-4 py-2 rounded-full text-sm font-semibold border-2 ${
            isToken 
              ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-300'
              : 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-300'
          }`}>
            {isToken ? 'Token' : 'Sticker'}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-bold text-text-color">{product.title}</h3>
            {product.description && (
              <p className="text-sm text-text-color-secondary mt-1">{product.description}</p>
            )}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="w-4 h-4 text-success-600" />
                <span className="text-xs font-medium text-text-color-secondary">Price</span>
              </div>
              <p className="text-lg font-bold text-text-color">{product.priceCoins.toLocaleString()} W-C</p>
            </div>

            <div className="rounded-lg border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-brand-600" />
                <span className="text-xs font-medium text-text-color-secondary">Sales</span>
              </div>
              <p className="text-lg font-bold text-text-color">{product.salesCount.toLocaleString()}</p>
            </div>

            <div className="rounded-lg border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-1">
                <Package className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-medium text-text-color-secondary">Inventory</span>
              </div>
              <p className="text-sm font-semibold text-text-color capitalize">{product.inventoryType}</p>
              {product.inventoryType === 'limited' && product.stockRemaining !== undefined && (
                <p className="text-xs text-text-color-muted mt-0.5">
                  {product.stockRemaining} / {product.stockTotal} remaining
                </p>
              )}
            </div>

            <div className="rounded-lg border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-medium text-text-color-secondary">Created</span>
              </div>
              <p className="text-sm font-semibold text-text-color">
                {new Date(product.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Additional Details */}
          <div className="rounded-lg border border-border-color bg-surface-hover p-4">
            <h4 className="text-sm font-semibold text-text-color mb-3">Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Product ID:</span>
                <span className="text-text-color font-mono">{product.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Type:</span>
                <span className="text-text-color capitalize">{product.type.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Status:</span>
                <span className="text-text-color capitalize">{product.status}</span>
              </div>
              {product.collection && (
                <div className="flex justify-between">
                  <span className="text-text-color-secondary">Collection:</span>
                  <span className="text-text-color">{product.collection}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Last Updated:</span>
                <span className="text-text-color">
                  {new Date(product.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
