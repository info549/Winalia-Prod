'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Plus, Trash2, GripVertical } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import type { ShopProduct } from '@/types';

interface BattlePassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: ShopProduct) => Promise<boolean>;
  product?: ShopProduct | null;
  isSubmitting: boolean;
}

interface RewardTier {
  id: string;
  tier: number;
  rewardName: string;
  rewardType: string;
  isPremium: boolean;
}

export function BattlePassModal({
  isOpen,
  onClose,
  onSave,
  product,
  isSubmitting,
}: BattlePassModalProps) {
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    seasonNumber: 1,
    startDate: '',
    endDate: '',
    priceCoins: 0,
    status: 'active' as 'active' | 'hidden' | 'upcoming' | 'archived',
  });

  const [rewardTiers, setRewardTiers] = useState<RewardTier[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen && product) {
      const battlePassData = product as any;
      setFormData({
        title: product.title || '',
        description: product.description || '',
        seasonNumber: battlePassData.seasonNumber || 1,
        startDate: battlePassData.startDate || '',
        endDate: battlePassData.endDate || '',
        priceCoins: product.priceCoins || 0,
        status: product.status || 'active',
      });
      setRewardTiers(battlePassData.rewardTiers || []);
      setErrors({});
    } else if (isOpen && !product) {
      setFormData({
        title: '',
        description: '',
        seasonNumber: 1,
        startDate: '',
        endDate: '',
        priceCoins: 0,
        status: 'active',
      });
      setRewardTiers([]);
      setErrors({});
    }
  }, [isOpen, product]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (formData.seasonNumber < 1) {
      newErrors.seasonNumber = 'Season number must be at least 1';
    }
    if (formData.priceCoins < 0) {
      newErrors.priceCoins = 'Price must be 0 or greater';
    }
    if (formData.startDate && formData.endDate && formData.startDate >= formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const productData: any = {
      ...(product || {}),
      id: product?.id || `battle-pass-${Date.now()}`,
      type: 'battle_pass',
      title: formData.title.trim(),
      description: formData.description.trim(),
      priceCoins: formData.priceCoins,
      status: formData.status,
      seasonNumber: formData.seasonNumber,
      startDate: formData.startDate,
      endDate: formData.endDate,
      rewardTiers: rewardTiers,
      salesCount: product?.salesCount || 0,
      createdAt: product?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const success = await onSave(productData);
    if (success) {
      onClose();
    }
  };

  const addRewardTier = () => {
    const newTier: RewardTier = {
      id: `tier-${Date.now()}`,
      tier: rewardTiers.length + 1,
      rewardName: '',
      rewardType: 'avatar',
      isPremium: false,
    };
    setRewardTiers([...rewardTiers, newTier]);
  };

  const removeRewardTier = (id: string) => {
    setRewardTiers(rewardTiers.filter(tier => tier.id !== id));
  };

  const updateRewardTier = (id: string, updates: Partial<RewardTier>) => {
    setRewardTiers(rewardTiers.map(tier => 
      tier.id === id ? { ...tier, ...updates } : tier
    ));
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Battle Pass' : 'Create Battle Pass'}
      size="xl"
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
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Battle Pass' : 'Create Battle Pass'}
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          {/* Title */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Title <span className="text-error-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Season 1 Battle Pass"
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
            {errors.title && <p className="text-xs text-error-500 mt-1">{errors.title}</p>}
          </div>

          {/* Season Number */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Season Number <span className="text-error-500">*</span>
            </label>
            <input
              type="number"
              value={formData.seasonNumber}
              onChange={(e) => setFormData({ ...formData, seasonNumber: parseInt(e.target.value) || 1 })}
              min="1"
              step="1"
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
            {errors.seasonNumber && <p className="text-xs text-error-500 mt-1">{errors.seasonNumber}</p>}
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

          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              Start Date
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-1.5">
              End Date
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
            />
            {errors.endDate && <p className="text-xs text-error-500 mt-1">{errors.endDate}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-text-color mb-1.5">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Brief description of the battle pass season..."
            rows={3}
            className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none"
          />
        </div>

        {/* Reward Tiers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-text-color">
              Reward Tiers ({rewardTiers.length})
            </label>
            <button
              onClick={addRewardTier}
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Tier
            </button>
          </div>

          {rewardTiers.length === 0 ? (
            <div className="rounded-lg border border-border-color bg-surface-hover p-6 text-center">
              <Trophy className="w-8 h-8 text-text-color-muted mx-auto mb-2" />
              <p className="text-sm text-text-color-secondary">No reward tiers yet</p>
              <p className="text-xs text-text-color-muted mt-1">Click "Add Tier" to create reward tiers</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {rewardTiers.map((tier, index) => (
                <div key={tier.id} className="flex items-center gap-2 p-3 rounded-lg border border-border-color bg-surface">
                  <div className="flex items-center justify-center w-8 h-8 rounded bg-brand-100 dark:bg-brand-900/20 text-brand-600 text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <input
                    type="text"
                    value={tier.rewardName}
                    onChange={(e) => updateRewardTier(tier.id, { rewardName: e.target.value })}
                    placeholder="Reward name"
                    className="flex-1 rounded border border-border-color bg-surface px-2 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none"
                  />
                  <select
                    value={tier.rewardType}
                    onChange={(e) => updateRewardTier(tier.id, { rewardType: e.target.value })}
                    className="rounded border border-border-color bg-surface px-2 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none"
                  >
                    <option value="avatar">Avatar</option>
                    <option value="decoration">Decoration</option>
                    <option value="boost">Boost</option>
                    <option value="coins">Coins</option>
                  </select>
                  <label className="flex items-center gap-1.5 text-xs text-text-color-secondary">
                    <input
                      type="checkbox"
                      checked={tier.isPremium}
                      onChange={(e) => updateRewardTier(tier.id, { isPremium: e.target.checked })}
                      className="rounded text-brand-600 focus:ring-brand-500"
                    />
                    Premium
                  </label>
                  <button
                    onClick={() => removeRewardTier(tier.id)}
                    type="button"
                    className="p-1.5 rounded hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors"
                    title="Remove tier"
                  >
                    <Trash2 className="w-4 h-4 text-error-600" />
                  </button>
                </div>
              ))}
            </div>
          )}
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
