'use client';

import React, { useState, useEffect } from 'react';
import { X, Star, Upload, Palette } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface AvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (avatar: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting: boolean;
}

const RARITY_OPTIONS = [
  { value: 'Epic', label: 'Epic', color: 'from-purple-500 to-purple-600' },
  { value: 'Legendary', label: 'Legendary', color: 'from-orange-500 to-orange-600' },
  { value: 'Mythical', label: 'Mythical', color: 'from-red-500 to-red-600' },
];

export function AvatarModal({ isOpen, onClose, onSave, product, isSubmitting }: AvatarModalProps) {
  const isEditing = !!product;
  const [formData, setFormData] = useState<Partial<ShopProduct>>({
    title: '',
    description: '',
    type: 'avatar',
    rarity: 'Epic',
    priceCoins: 0,
    imageUrl: '',
    colorHex: '#000000',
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
        type: 'avatar',
        rarity: 'Epic',
        priceCoins: 0,
        imageUrl: '',
        colorHex: '#000000',
        status: 'active',
        inventoryType: 'unlimited',
      });
    }
  }, [product, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const avatarData: ShopProduct = {
      ...(product || {}),
      id: product?.id || `avatar-${Date.now()}`,
      type: 'avatar',
      title: formData.title || '',
      description: formData.description || '',
      rarity: formData.rarity as any,
      priceCoins: formData.priceCoins || 0,
      imageUrl: formData.imageUrl,
      colorHex: formData.colorHex,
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

    const success = await onSave(avatarData);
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
      title={isEditing ? 'Edit Avatar' : 'Create Avatar'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Avatar Preview */}
        <div className="flex items-center justify-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
          {formData.imageUrl ? (
            <div className="relative">
              <img
                src={formData.imageUrl}
                alt={formData.title || 'Avatar preview'}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-white dark:border-gray-800 shadow-xl"
              />
              <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${
                RARITY_OPTIONS.find(r => r.value === formData.rarity)?.color || 'from-gray-500 to-gray-600'
              }`}>
                {formData.rarity}
              </div>
            </div>
          ) : (
            <div className="w-32 h-32 rounded-2xl bg-surface-hover flex items-center justify-center border-2 border-dashed border-border-color">
              <Star className="w-12 h-12 text-text-color-muted" />
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Avatar Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e => updateField('title', e.target.value)}
              placeholder="e.g., Drake, Messi, Einstein"
              required
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Description
            </label>
            <textarea
              value={formData.description || ''}
              onChange={e => updateField('description', e.target.value)}
              placeholder="Brief description of the avatar..."
              rows={3}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
            />
          </div>
        </div>

        {/* Rarity Selection */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-2">
            Rarity *
          </label>
          <div className="grid grid-cols-3 gap-3">
            {RARITY_OPTIONS.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField('rarity', option.value)}
                className={`relative p-4 rounded-xl border-2 transition-all ${
                  formData.rarity === option.value
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-border-color hover:border-brand-300'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${option.color} mx-auto mb-2`} />
                <p className="text-sm font-medium text-text-color">{option.label}</p>
                {formData.rarity === option.value && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Image & Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                placeholder="https://example.com/avatar.png"
                required
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Name Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={formData.colorHex ?? '#000000'}
                onChange={e => updateField('colorHex', e.target.value)}
                className="w-12 h-10 rounded-lg border border-border-color cursor-pointer"
              />
              <input
                type="text"
                value={formData.colorHex ?? '#000000'}
                onChange={e => updateField('colorHex', e.target.value)}
                placeholder="#000000"
                className="flex-1 rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color font-mono focus:border-brand-500 outline-none"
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
                onChange={e => updateField('status', e.target.value)}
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
            className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Avatar' : 'Create Avatar'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
