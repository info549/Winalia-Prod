'use client';

import React from 'react';
import { Palette, TrendingUp, DollarSign, Calendar, Edit2 } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface NameColorPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

export function NameColorPreview({ isOpen, onClose, product, onEdit }: NameColorPreviewProps) {
  if (!product) return null;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Name Color Preview"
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
              Edit Color
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Color Preview */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md rounded-2xl border-2 border-border-color bg-surface-hover p-8">
            <div className="text-center mb-4">
              <p className="text-sm text-text-color-secondary mb-2">Preview</p>
              <p 
                className="text-4xl font-bold"
                style={{ color: product.colorHex || '#8b5cf6' }}
              >
                Username
              </p>
            </div>
            
            {/* Color Swatch */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <div
                className="w-24 h-24 rounded-xl border-2 border-white/20 shadow-lg"
                style={{ backgroundColor: product.colorHex || '#8b5cf6' }}
              />
              <div className="text-left">
                <p className="text-xs text-text-color-secondary">Hex Code</p>
                <p className="text-lg font-mono font-bold text-text-color">{product.colorHex || '#8b5cf6'}</p>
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
                <Palette className="w-4 h-4 text-purple-600" />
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
                <span className="text-text-color">Name Color</span>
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
