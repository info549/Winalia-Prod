'use client';

import React, { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface NameColorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (color: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting: boolean;
}

export function NameColorModal({ isOpen, onClose, onSave, product, isSubmitting }: NameColorModalProps) {
  const isEditing = !!product;
  const [formData, setFormData] = useState<Partial<ShopProduct>>({
    title: '',
    description: '',
    type: 'name_color',
    colorHex: '#FF0000',
    priceCoins: 0,
    status: 'active',
    inventoryType: 'unlimited',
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
        type: 'name_color',
        colorHex: '#FF0000',
        priceCoins: 0,
        status: 'active',
        inventoryType: 'unlimited',
      });
    }
  }, [product, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const colorData: ShopProduct = {
      ...(product || {}),
      id: product?.id || `name-color-${Date.now()}`,
      type: 'name_color',
      title: formData.title || '',
      description: formData.description || '',
      colorHex: formData.colorHex || '#FF0000',
      priceCoins: formData.priceCoins || 0,
      status: formData.status || 'active',
      inventoryType: formData.inventoryType || 'unlimited',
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

    const success = await onSave(colorData);
    if (success) {
      onClose();
    }
  };

  const updateField = (field: keyof ShopProduct, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Name Color' : 'Create Name Color'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Color Preview */}
        <div className="flex items-center justify-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
          <div className="text-center">
            <div 
              className="w-32 h-32 rounded-2xl mx-auto mb-4 border-4 border-white dark:border-gray-800 shadow-xl"
              style={{ backgroundColor: formData.colorHex || '#FF0000' }}
            />
            <p 
              className="text-2xl font-bold"
              style={{ color: formData.colorHex || '#FF0000' }}
            >
              {formData.title || 'Preview Text'}
            </p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Color Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e => updateField('title', e.target.value)}
              placeholder="e.g., Ruby Red, Ocean Blue, Gold"
              required
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Color Value *
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={formData.colorHex ?? '#FF0000'}
                onChange={e => updateField('colorHex', e.target.value)}
                className="w-16 h-12 rounded-lg border border-border-color cursor-pointer"
              />
              <input
                type="text"
                value={formData.colorHex ?? '#FF0000'}
                onChange={e => updateField('colorHex', e.target.value)}
                placeholder="#FF0000"
                required
                pattern="^#[0-9A-Fa-f]{6}$"
                className="flex-1 rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color font-mono focus:border-brand-500 outline-none"
              />
            </div>
            <p className="text-xs text-text-color-muted mt-1">Enter a valid hex color code (e.g., #FF0000)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Description
            </label>
            <textarea
              value={formData.description || ''}
              onChange={e => updateField('description', e.target.value)}
              placeholder="Brief description of this color..."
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
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Palette className="w-4 h-4" />
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Color' : 'Create Color'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
