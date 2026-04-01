'use client';

import React, { useState, useEffect } from 'react';
import { Zap, Upload } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface BoostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (boost: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting: boolean;
}

export function BoostModal({ isOpen, onClose, onSave, product, isSubmitting }: BoostModalProps) {
  const isEditing = !!product;
  const [formData, setFormData] = useState<Partial<ShopProduct>>({
    title: '',
    description: '',
    type: 'boost',
    imageUrl: '',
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
        type: 'boost',
        imageUrl: '',
        priceCoins: 0,
        status: 'active',
        inventoryType: 'unlimited',
      });
    }
  }, [product, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const boostData: ShopProduct = {
      ...(product || {}),
      id: product?.id || `boost-${Date.now()}`,
      type: 'boost',
      title: formData.title || '',
      description: formData.description || '',
      priceCoins: formData.priceCoins || 0,
      imageUrl: formData.imageUrl,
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

    const success = await onSave(boostData);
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
      title={isEditing ? 'Edit Boost' : 'Create Boost'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Preview */}
        <div className="flex items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl">
          <div className="text-center">
            {formData.imageUrl ? (
              <div className="w-24 h-24 mx-auto mb-4 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
                <img src={formData.imageUrl} alt={formData.title || 'Preview'} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl">
                <Zap className="w-12 h-12 text-white" />
              </div>
            )}
            <p className="text-xl font-bold text-text-color">{formData.title || 'Preview Boost'}</p>
            <p className="text-sm text-text-color-muted mt-1">{formData.description || 'Gameplay boost'}</p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Boost Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e => updateField('title', e.target.value)}
              placeholder="e.g., 2x XP Boost, Win Streak Multiplier"
              required
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Description *
            </label>
            <textarea
              value={formData.description || ''}
              onChange={e => updateField('description', e.target.value)}
              placeholder="Describe what this boost does and how long it lasts..."
              rows={3}
              required
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Image URL
            </label>
            <div className="relative">
              <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-color-muted" />
              <input
                type="url"
                value={formData.imageUrl}
                onChange={e => updateField('imageUrl', e.target.value)}
                placeholder="https://example.com/boost-icon.png"
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
              />
            </div>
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
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Zap className="w-4 h-4" />
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Boost' : 'Create Boost'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
