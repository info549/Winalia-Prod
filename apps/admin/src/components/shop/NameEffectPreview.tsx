'use client';

import React from 'react';
import { Sparkles, TrendingUp, DollarSign, Calendar, Edit2 } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface NameEffectPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

export function NameEffectPreview({ isOpen, onClose, product, onEdit }: NameEffectPreviewProps) {
  if (!product) return null;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Name Effect Preview"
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
              Edit Effect
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Effect Preview */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md rounded-2xl border-2 border-border-color bg-gradient-to-br from-surface to-surface-hover p-8">
            <div className="text-center mb-4">
              <p className="text-sm text-text-color-secondary mb-2">Effect Preview</p>
              <div className="relative inline-block">
                <p 
                  className="text-4xl font-bold animate-pulse"
                  style={{ 
                    color: product.effectColor || '#8b5cf6',
                    textShadow: `0 0 20px ${product.effectColor || '#8b5cf6'}40`
                  }}
                >
                  Username
                </p>
                <div className="absolute -top-2 -right-2">
                  <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
                </div>
              </div>
            </div>
            
            {/* Effect Details */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between px-4 py-2 rounded-lg bg-surface">
                <span className="text-sm text-text-color-secondary">Effect Type</span>
                <span className="text-sm font-semibold text-text-color">{product.effectType || 'Custom'}</span>
              </div>
              <div className="flex items-center justify-between px-4 py-2 rounded-lg bg-surface">
                <span className="text-sm text-text-color-secondary">Effect Color</span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded border-2 border-white/20"
                    style={{ backgroundColor: product.effectColor || '#8b5cf6' }}
                  />
                  <span className="text-sm font-mono text-text-color">{product.effectColor || '#8b5cf6'}</span>
                </div>
              </div>
            </div>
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
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-medium text-text-color-secondary">Status</span>
              </div>
              <p className="text-sm font-semibold text-text-color capitalize">{product.status}</p>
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
                <span className="text-text-color">Name Effect</span>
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
