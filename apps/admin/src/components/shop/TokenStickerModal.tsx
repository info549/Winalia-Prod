'use client';

import React, { useState, useEffect } from 'react';
import { Coins, Sticker, Upload } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface TokenStickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  productType: 'token' | 'sticker';
  isSubmitting: boolean;
}

export function TokenStickerModal({ isOpen, onClose, onSave, product, productType, isSubmitting }: TokenStickerModalProps) {
  const isEditing = !!product;
  const [formData, setFormData] = useState<Partial<ShopProduct>>({
    title: '',
    description: '',
    type: productType,
    imageUrl: '',
    priceCoins: 0,
    status: 'active',
    inventoryType: 'limited',
    stockTotal: 100,
    stockRemaining: 100,
  });

  useEffect(() => {
    if (product) {
      setFormData({
        ...product,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        type: productType,
        imageUrl: '',
        priceCoins: 0,
        status: 'active',
        inventoryType: 'limited',
        stockTotal: 100,
        stockRemaining: 100,
      });
    }
  }, [product, productType, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const itemData: ShopProduct = {
      ...(product || {}),
      id: product?.id || `${productType}-${Date.now()}`,
      type: productType,
      title: formData.title || '',
      description: formData.description || '',
      priceCoins: formData.priceCoins || 0,
      imageUrl: formData.imageUrl,
      status: formData.status || 'active',
      inventoryType: formData.inventoryType || 'limited',
      stockTotal: formData.stockTotal,
      stockRemaining: formData.stockRemaining,
      salesCount: product?.salesCount || 0,
      ownershipCount: product?.ownershipCount || 0,
      isActive: (formData.status || 'active') === 'active',
      assets: product?.assets || [],
      prices: product?.prices || [],
      currency: product?.currency || 'coins',
      isFreePromo: product?.isFreePromo || false,
      priceVisibility: product?.priceVisibility || 'always',
      createdAt: product?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as ShopProduct;

    const success = await onSave(itemData);
    if (success) {
      onClose();
    }
  };

  const updateField = (field: keyof ShopProduct, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const Icon = productType === 'token' ? Coins : Sticker;
  const title = productType === 'token' ? 'Token' : 'Sticker';
  const colorClass = productType === 'token' ? 'from-yellow-500 to-orange-500' : 'from-pink-500 to-purple-500';

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? `Edit ${title}` : `Create ${title}`}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Preview */}
        <div className="flex items-center justify-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 rounded-xl">
          <div className="text-center">
            {formData.imageUrl ? (
              <div className="w-24 h-24 mx-auto mb-4 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
                <img src={formData.imageUrl} alt={formData.title || 'Preview'} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className={`w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${colorClass} flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl`}>
                <Icon className="w-12 h-12 text-white" />
              </div>
            )}
            <p className="text-xl font-bold text-text-color">{formData.title || `Preview ${title}`}</p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              {title} Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e => updateField('title', e.target.value)}
              placeholder={`e.g., ${productType === 'token' ? 'Gold Token, Silver Token' : 'Victory Sticker, Champion Badge'}`}
              required
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Image URL *
            </label>
            <div className="relative">
              <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted" />
              <input
                type="url"
                value={formData.imageUrl}
                onChange={e => updateField('imageUrl', e.target.value)}
                placeholder="https://example.com/image.png"
                required
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Description
            </label>
            <textarea
              value={formData.description || ''}
              onChange={e => updateField('description', e.target.value)}
              placeholder={`Describe this ${productType}...`}
              rows={2}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
            />
          </div>
        </div>

        {/* Pricing */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Price (W-Coins) *
          </label>
          <input
            type="number"
            value={formData.priceCoins}
            onChange={e => updateField('priceCoins', Number(e.target.value))}
            min={0}
            step={1}
            required
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
          />
        </div>

        {/* Inventory */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Inventory Type
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="inventoryType"
                  value="unlimited"
                  checked={formData.inventoryType === 'unlimited'}
                  onChange={e => updateField('inventoryType', e.target.value as any)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-text-color">Unlimited</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="inventoryType"
                  value="limited"
                  checked={formData.inventoryType === 'limited'}
                  onChange={e => updateField('inventoryType', e.target.value as any)}
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-text-color">Limited</span>
              </label>
            </div>
          </div>

          {formData.inventoryType === 'limited' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-text-color mb-1.5">
                  Total Stock
                </label>
                <input
                  type="number"
                  value={formData.stockTotal ?? 0}
                  onChange={e => updateField('stockTotal', Number(e.target.value))}
                  min={0}
                  className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-color mb-1.5">
                  Remaining Stock
                </label>
                <input
                  type="number"
                  value={formData.stockRemaining ?? 0}
                  onChange={e => updateField('stockRemaining', Number(e.target.value))}
                  min={0}
                  max={formData.stockTotal}
                  className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-2">
            Status
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="active"
                checked={formData.status === 'active'}
                onChange={e => updateField('status', e.target.value as any)}
                className="w-4 h-4 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-text-color">Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="hidden"
                checked={formData.status === 'hidden'}
                onChange={e => updateField('status', e.target.value as any)}
                className="w-4 h-4 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-text-color">Hidden</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-color">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              productType === 'token' ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-pink-600 hover:bg-pink-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            {isSubmitting ? 'Saving...' : productType === 'token' ? (isEditing ? 'Update Token' : 'Create Token') : (isEditing ? 'Update Sticker' : 'Create Sticker')}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
