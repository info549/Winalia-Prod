'use client';

import React from 'react';
import { Zap, TrendingUp, DollarSign, Calendar, Edit2, Users, Clock } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface BoostPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

export function BoostPreview({ isOpen, onClose, product, onEdit }: BoostPreviewProps) {
  if (!product) return null;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Boost Preview"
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
              Edit Boost
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Boost Display */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md rounded-2xl border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-8 shadow-lg">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-orange-500 text-white mb-4 shadow-lg">
                <Zap className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100 mb-2">
                {product.title}
              </h3>
              {product.description && (
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  {product.description}
                </p>
              )}
            </div>

            {product.imageUrl && (
              <div className="mt-6 rounded-lg overflow-hidden border-2 border-orange-300">
                <img src={product.imageUrl} alt={product.title} className="w-full h-auto" />
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-4">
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
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-medium text-text-color-secondary">Active Users</span>
              </div>
              <p className="text-lg font-bold text-text-color">{product.ownershipCount.toLocaleString()}</p>
            </div>

            <div className="rounded-lg border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-orange-600" />
                <span className="text-xs font-medium text-text-color-secondary">Status</span>
              </div>
              <p className="text-sm font-semibold text-text-color capitalize">{product.status}</p>
            </div>
          </div>

          {/* Boost Benefits */}
          <div className="rounded-lg border border-border-color bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 p-4">
            <h4 className="text-sm font-semibold text-text-color mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-600" />
              Boost Benefits
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-text-color">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Enhanced gameplay performance</span>
              </div>
              <div className="flex items-center gap-2 text-text-color">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Temporary advantage in matches</span>
              </div>
              <div className="flex items-center gap-2 text-text-color">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Stackable with other boosts</span>
              </div>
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
                <span className="text-text-color">Boost</span>
              </div>
              {product.collection && (
                <div className="flex justify-between">
                  <span className="text-text-color-secondary">Collection:</span>
                  <span className="text-text-color">{product.collection}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Created:</span>
                <span className="text-text-color">
                  {new Date(product.createdAt).toLocaleDateString()}
                </span>
              </div>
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
