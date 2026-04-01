'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useTierActions } from '@/hooks/battlePass/useTierActions';
import { useToast } from '@/lib/toast';
import { REWARD_TYPE_CONFIGS } from '@/lib/battlePass/mockData';
import type { BattlePassTier, BattlePassReward, RewardType } from '@/types/battlePass';

interface RewardEditorProps {
  tier: BattlePassTier;
  reward?: BattlePassReward | null;
  seasonId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function RewardEditor({ tier, reward, seasonId, onClose, onSuccess }: RewardEditorProps) {
  const { addReward, updateReward, isAdding, isUpdating } = useTierActions(seasonId);
  const { addToast } = useToast();
  const isEditing = !!reward;

  const [formData, setFormData] = useState({
    name: reward?.name || '',
    type: (reward?.type || 'w-coins') as RewardType,
    amount: reward?.amount?.toString() || '',
    isPremium: reward?.isPremium ?? false,
    iconUrl: reward?.iconUrl || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedTypeConfig = REWARD_TYPE_CONFIGS.find(c => c.type === formData.type);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Reward name is required';
    }

    if (selectedTypeConfig?.supportsAmount && !formData.amount) {
      newErrors.amount = 'Amount is required for this reward type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const rewardData = {
      tierId: tier.id,
      name: formData.name.trim(),
      type: formData.type,
      amount: formData.amount ? parseFloat(formData.amount) : undefined,
      isPremium: formData.isPremium,
      iconUrl: formData.iconUrl || selectedTypeConfig?.defaultIcon,
      order: reward?.order || 0,
    };

    if (isEditing && reward) {
      updateReward({ ...reward, ...rewardData }, {
        onSuccess: () => {
          addToast({ type: 'success', title: 'Reward Updated', message: `${rewardData.name} has been updated` });
          onSuccess();
        },
        onError: (error: any) => {
          addToast({ type: 'error', title: 'Update Failed', message: error.message });
        },
      });
    } else {
      addReward({ tierId: tier.id, reward: rewardData }, {
        onSuccess: () => {
          addToast({ type: 'success', title: 'Reward Added', message: `${rewardData.name} has been added to Tier ${tier.tier}` });
          onSuccess();
        },
        onError: (error: any) => {
          addToast({ type: 'error', title: 'Creation Failed', message: error.message });
        },
      });
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Auto-fill name and icon when type changes
    if (field === 'type') {
      const config = REWARD_TYPE_CONFIGS.find(c => c.type === value);
      if (config && !isEditing) {
        setFormData(prev => ({
          ...prev,
          name: config.label,
          iconUrl: config.defaultIcon,
          amount: config.defaultAmount?.toString() || '',
        }));
      }
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[999998] bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-border-color px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-text-color">
              {isEditing ? 'Edit Reward' : 'Add Reward'}
            </h3>
            <p className="text-sm text-text-color-secondary">Tier {tier.tier}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
          >
            <X className="w-5 h-5 text-text-color-secondary" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Reward Type */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Reward Type *
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
              className="w-full rounded-lg border border-border-color bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
            >
              {REWARD_TYPE_CONFIGS.map((config) => (
                <option key={config.type} value={config.type}>
                  {config.label}
                </option>
              ))}
            </select>
            {selectedTypeConfig && (
              <p className="text-xs text-text-color-muted mt-1">{selectedTypeConfig.description}</p>
            )}
          </div>

          {/* Reward Name */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Reward Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`w-full rounded-lg border ${errors.name ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
              placeholder="e.g., 5 Snipes"
            />
            {errors.name && (
              <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Amount (conditional) */}
          {selectedTypeConfig?.supportsAmount && (
            <div>
              <label className="block text-sm font-medium text-text-color mb-2">
                Amount *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                className={`w-full rounded-lg border ${errors.amount ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
                placeholder="e.g., 5"
              />
              {errors.amount && (
                <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.amount}</p>
              )}
            </div>
          )}

          {/* Icon URL */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Icon URL (optional)
            </label>
            <input
              type="text"
              value={formData.iconUrl}
              onChange={(e) => handleChange('iconUrl', e.target.value)}
              className="w-full rounded-lg border border-border-color bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
              placeholder="/path/to/icon.png"
            />
            <p className="text-xs text-text-color-muted mt-1">
              Leave empty to use default icon for this reward type
            </p>
          </div>

          {/* Premium Toggle */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPremium}
                onChange={(e) => handleChange('isPremium', e.target.checked)}
                className="w-5 h-5 rounded border-border-color text-brand-600 focus:ring-2 focus:ring-brand-500/20"
              />
              <div>
                <span className="text-sm font-medium text-text-color">Premium Reward</span>
                <p className="text-xs text-text-color-muted">Only available to premium pass holders</p>
              </div>
            </label>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-border-color">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isAdding || isUpdating}
              className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAdding || isUpdating ? 'Saving...' : isEditing ? 'Update Reward' : 'Add Reward'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
