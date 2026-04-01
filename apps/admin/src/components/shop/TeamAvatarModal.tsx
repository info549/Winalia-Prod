'use client';

import React, { useState, useEffect } from 'react';
import { Upload, X } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface TeamAvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting: boolean;
}

export function TeamAvatarModal({
  isOpen,
  onClose,
  onSave,
  product,
  isSubmitting,
}: TeamAvatarModalProps) {
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    teamName: '',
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
        teamName: (product as any).teamName || '',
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
        teamName: '',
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
    if (!formData.teamName.trim()) {
      newErrors.teamName = 'Team name is required';
    }
    if (formData.priceCoins < 0) {
      newErrors.priceCoins = 'Price must be 0 or greater';
    }
    if (!formData.imageUrl.trim()) {
      newErrors.imageUrl = 'Image URL is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const productData: any = {
      ...(product || {}),
      id: product?.id || `team-avatar-${Date.now()}`,
      type: 'team_avatar',
      title: formData.title.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim(),
      priceCoins: formData.priceCoins,
      status: formData.status,
      teamName: formData.teamName.trim(),
      salesCount: product?.salesCount || 0,
      createdAt: product?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const success = await onSave(productData);
    if (success) {
      onClose();
    }
  };

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, imageUrl: url });
    setImagePreview(url);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Team Avatar' : 'Create Team Avatar'}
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
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Team Avatar' : 'Create Team Avatar'}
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
            placeholder="e.g., Real Madrid Team Avatar"
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
          />
          {errors.title && <p className="text-xs text-error-500 mt-1">{errors.title}</p>}
        </div>

        {/* Team Name */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Team Name <span className="text-error-500">*</span>
          </label>
          <input
            type="text"
            value={formData.teamName}
            onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
            placeholder="e.g., Real Madrid"
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
          />
          {errors.teamName && <p className="text-xs text-error-500 mt-1">{errors.teamName}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Brief description of the team avatar..."
            rows={3}
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Image URL <span className="text-error-500">*</span>
          </label>
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => handleImageUrlChange(e.target.value)}
                placeholder="https://example.com/team-avatar.png"
                className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
              />
              {errors.imageUrl && <p className="text-xs text-error-500 mt-1">{errors.imageUrl}</p>}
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
            Enter the URL of the team avatar image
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
