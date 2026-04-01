'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface DecorationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting: boolean;
}

const DECORATION_VARIANTS = [
  { value: 'aurora-orbit', label: 'Aurora Orbit', color: '#a78bfa' },
  { value: 'electric-storm', label: 'Electric Storm', color: '#60a5fa' },
  { value: 'ember-core', label: 'Ember Core', color: '#f97316' },
  { value: 'ocean-tide', label: 'Ocean Tide', color: '#06b6d4' },
  { value: 'cosmic-drift', label: 'Cosmic Drift', color: '#c084fc' },
  { value: 'neon-pulse', label: 'Neon Pulse', color: '#22d3ee' },
] as const;

export function DecorationModal({
  isOpen,
  onClose,
  onSave,
  product,
  isSubmitting,
}: DecorationModalProps) {
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    decorationVariant: 'aurora-orbit',
    imageUrl: '',
    priceCoins: 0,
    status: 'active' as 'active' | 'hidden' | 'upcoming' | 'archived',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    if (isOpen && product) {
      setFormData({
        title: product.title || '',
        description: product.description || '',
        decorationVariant: product.decorationVariant || 'aurora-orbit',
        imageUrl: product.imageUrl || '',
        priceCoins: product.priceCoins || 0,
        status: product.status || 'active',
      });
      setImagePreview(product.imageUrl || '');
      setErrors({});
    } else if (isOpen && !product) {
      setFormData({
        title: '',
        description: '',
        decorationVariant: 'aurora-orbit',
        imageUrl: '',
        priceCoins: 0,
        status: 'active',
      });
      setImagePreview('');
      setErrors({});
    }
  }, [isOpen, product]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (formData.priceCoins < 0) {
      newErrors.priceCoins = 'Price must be 0 or greater';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const productData: ShopProduct = {
      ...(product || {}),
      id: product?.id || `decoration-${Date.now()}`,
      type: 'decoration',
      title: formData.title.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim() || undefined,
      priceCoins: formData.priceCoins,
      status: formData.status,
      decorationVariant: formData.decorationVariant,
      salesCount: product?.salesCount || 0,
      createdAt: product?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as ShopProduct;

    const success = await onSave(productData);
    if (success) {
      onClose();
    }
  };

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, imageUrl: url });
    setImagePreview(url);
  };

  const selectedVariant = DECORATION_VARIANTS.find(v => v.value === formData.decorationVariant);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Decoration' : 'Create Decoration'}
      size="lg"
      footer={
        <div className="flex items-center justify-end gap-3 w-full">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
          >
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Decoration' : 'Create Decoration'}
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Title <span className="text-error-500">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Aurora Orbit Effect"
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
          />
          {errors.title && <p className="text-xs text-error-500 mt-1">{errors.title}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Brief description of the decoration effect..."
            rows={3}
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
          />
        </div>

        {/* Decoration Variant */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Decoration Variant <span className="text-error-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {DECORATION_VARIANTS.map((variant) => (
              <label
                key={variant.value}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                  formData.decorationVariant === variant.value
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-border-color hover:bg-surface-hover'
                }`}
              >
                <input
                  type="radio"
                  name="decorationVariant"
                  value={variant.value}
                  checked={formData.decorationVariant === variant.value}
                  onChange={(e) => setFormData({ ...formData, decorationVariant: e.target.value })}
                  className="text-brand-600 focus:ring-brand-500"
                />
                <div className="flex items-center gap-2 flex-1">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: variant.color }}
                  />
                  <span className="text-sm text-text-color">{variant.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Preview */}
        {selectedVariant && (
          <div className="rounded-lg border border-border-color bg-surface-hover p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-text-color-secondary" />
              <span className="text-sm font-medium text-text-color">Effect Preview</span>
            </div>
            <div className="flex items-center justify-center py-6">
              <div
                className="px-6 py-3 rounded-lg font-semibold text-lg"
                style={{
                  background: `linear-gradient(135deg, ${selectedVariant.color}40, ${selectedVariant.color}20)`,
                  color: selectedVariant.color,
                  border: `2px solid ${selectedVariant.color}60`,
                }}
              >
                {selectedVariant.label}
              </div>
            </div>
          </div>
        )}

        {/* Image URL (Optional) */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Image URL (Optional)
          </label>
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => handleImageUrlChange(e.target.value)}
                placeholder="https://example.com/decoration-preview.png"
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
              />
            </div>
            {imagePreview && (
              <div className="w-20 h-20 rounded-lg border border-border-color overflow-hidden bg-surface-hover flex-shrink-0">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={() => setImagePreview('')}
                />
              </div>
            )}
          </div>
          <p className="text-xs text-text-color-muted mt-1">
            Optional preview image for the decoration
          </p>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Price (W-Coins) <span className="text-error-500">*</span>
          </label>
          <input
            type="number"
            value={formData.priceCoins}
            onChange={(e) => setFormData({ ...formData, priceCoins: parseInt(e.target.value) || 0 })}
            min="0"
            step="1"
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
          />
          {errors.priceCoins && <p className="text-xs text-error-500 mt-1">{errors.priceCoins}</p>}
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">Status</label>
          <div className="grid grid-cols-2 gap-3">
            {(['active', 'hidden', 'upcoming', 'archived'] as const).map((status) => (
              <label
                key={status}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-colors ${
                  formData.status === status
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-border-color hover:bg-surface-hover'
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={formData.status === status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-text-color capitalize">{status}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
