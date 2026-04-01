'use client';

import React from 'react';
import { Award, TrendingUp, DollarSign, Calendar, Edit2 } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface DecorationPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

const DECORATION_COLORS: Record<string, string> = {
  'aurora-orbit': '#a78bfa',
  'electric-storm': '#60a5fa',
  'ember-core': '#f97316',
  'ocean-tide': '#06b6d4',
  'cosmic-drift': '#c084fc',
  'neon-pulse': '#22d3ee',
};

export function DecorationPreview({ isOpen, onClose, product, onEdit }: DecorationPreviewProps) {
  if (!product) return null;

  const variantColor = product.decorationVariant ? DECORATION_COLORS[product.decorationVariant] : '#a78bfa';

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Decoration Preview"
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
              Edit Decoration
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Decoration Preview */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md rounded-2xl border-2 border-border-color bg-surface-hover p-8">
            <div className="text-center mb-4">
              <p className="text-sm text-text-color-secondary mb-4">Decoration Effect</p>
              <div 
                className="relative inline-block px-8 py-4 rounded-xl font-bold text-2xl"
                style={{
                  background: `linear-gradient(135deg, ${variantColor}40, ${variantColor}20)`,
                  color: variantColor,
                  border: `2px solid ${variantColor}60`,
                  boxShadow: `0 0 30px ${variantColor}30`
                }}
              >
                <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full animate-pulse" style={{ backgroundColor: variantColor }} />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full animate-pulse" style={{ backgroundColor: variantColor }} />
                Profile Decoration
              </div>
            </div>
            
            {/* Variant Info */}
            <div className="mt-6 px-4 py-3 rounded-lg bg-surface">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-color-secondary">Variant</span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: variantColor }}
                  />
                  <span className="text-sm font-semibold text-text-color capitalize">
                    {product.decorationVariant?.replace('-', ' ') || 'Custom'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {product.imageUrl && (
            <div className="mt-4 w-32 h-32 rounded-lg overflow-hidden border-2 border-border-color">
              <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
            </div>
          )}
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
                <Award className="w-4 h-4 text-green-600" />
                <span className="text-xs font-medium text-text-color-secondary">Status</span>
              </div>
              <p className="text-sm font-semibold text-text-color capitalize">{product.status}</p>
            </div>

            <div className="rounded-lg border border-border-color bg-surface p-4">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-blue-600" />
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
                <span className="text-text-color">Decoration</span>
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
