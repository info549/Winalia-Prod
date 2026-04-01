'use client';

import React from 'react';
import { Users, TrendingUp, DollarSign, Calendar, Edit2, Shield } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface TeamAvatarPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  product: ShopProduct | null;
  onEdit?: () => void;
}

export function TeamAvatarPreview({ isOpen, onClose, product, onEdit }: TeamAvatarPreviewProps) {
  if (!product) return null;

  const teamName = (product as any).teamName || 'Unknown Team';

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Team Avatar Preview"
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
              Edit Team Avatar
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Team Avatar Display */}
        <div className="flex flex-col items-center">
          {product.imageUrl ? (
            <div className="w-48 h-48 rounded-2xl overflow-hidden bg-surface-hover border-2 border-brand-500 shadow-lg">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-48 h-48 rounded-2xl bg-surface-hover border-2 border-brand-500 flex items-center justify-center">
              <Users className="w-24 h-24 text-text-color-muted" />
            </div>
          )}
          
          {/* Team Badge */}
          <div className="mt-4 px-4 py-2 rounded-full text-sm font-semibold bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 border-2 border-brand-300 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            {teamName}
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
                <Users className="w-4 h-4 text-blue-600" />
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
                <span className="text-text-color">Team Avatar</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-color-secondary">Team:</span>
                <span className="text-text-color font-semibold">{teamName}</span>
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
