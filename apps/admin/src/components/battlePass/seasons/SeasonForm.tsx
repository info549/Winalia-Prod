'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useSeasonActions } from '@/hooks/battlePass/useSeasonActions';
import { useToast } from '@/lib/toast';
import type { BattlePassSeason, SeasonStatus } from '@/types/battlePass';

interface SeasonFormProps {
  season?: BattlePassSeason | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function SeasonForm({ season, onClose, onSuccess }: SeasonFormProps) {
  const { createSeason, updateSeason, isCreating, isUpdating } = useSeasonActions();
  const { addToast } = useToast();
  const isEditing = !!season;

  const [formData, setFormData] = useState({
    name: season?.name || '',
    description: season?.description || '',
    startDate: season?.startDate ? new Date(season.startDate).toISOString().split('T')[0] : '',
    endDate: season?.endDate ? new Date(season.endDate).toISOString().split('T')[0] : '',
    price: season?.price?.toString() || '7.49',
    status: (season?.status || 'draft') as SeasonStatus,
    maxTier: season?.maxTier?.toString() || '25',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Season name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate && new Date(formData.startDate) >= new Date(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    const price = parseFloat(formData.price);
    if (isNaN(price) || price < 0) {
      newErrors.price = 'Invalid price';
    }

    const maxTier = parseInt(formData.maxTier);
    if (isNaN(maxTier) || maxTier < 1 || maxTier > 100) {
      newErrors.maxTier = 'Max tier must be between 1 and 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const seasonData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
      price: parseFloat(formData.price),
      status: formData.status,
      maxTier: parseInt(formData.maxTier),
      bannerUrl: season?.bannerUrl,
    };

    if (isEditing && season) {
      updateSeason({ ...season, ...seasonData }, {
        onSuccess: () => {
          addToast({ type: 'success', title: 'Season Updated', message: `${seasonData.name} has been updated` });
          onSuccess();
        },
        onError: (error: any) => {
          addToast({ type: 'error', title: 'Update Failed', message: error.message });
        },
      });
    } else {
      createSeason(seasonData, {
        onSuccess: () => {
          addToast({ type: 'success', title: 'Season Created', message: `${seasonData.name} has been created` });
          onSuccess();
        },
        onError: (error: any) => {
          addToast({ type: 'error', title: 'Creation Failed', message: error.message });
        },
      });
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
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
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-border-color px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-text-color">
            {isEditing ? 'Edit Season' : 'Create New Season'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
          >
            <X className="w-5 h-5 text-text-color-secondary" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Season Name */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Season Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`w-full rounded-lg border ${errors.name ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
              placeholder="e.g., Season 1 - Launch"
            />
            {errors.name && (
              <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              className={`w-full rounded-lg border ${errors.description ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors resize-none`}
              placeholder="Describe the season and its rewards..."
            />
            {errors.description && (
              <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.description}</p>
            )}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-color mb-2">
                Start Date *
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => handleChange('startDate', e.target.value)}
                className={`w-full rounded-lg border ${errors.startDate ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
              />
              {errors.startDate && (
                <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.startDate}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-color mb-2">
                End Date *
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => handleChange('endDate', e.target.value)}
                className={`w-full rounded-lg border ${errors.endDate ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
              />
              {errors.endDate && (
                <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.endDate}</p>
              )}
            </div>
          </div>

          {/* Price and Max Tier */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-color mb-2">
                Price (USD) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => handleChange('price', e.target.value)}
                className={`w-full rounded-lg border ${errors.price ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
              />
              {errors.price && (
                <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.price}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-color mb-2">
                Max Tier *
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={formData.maxTier}
                onChange={(e) => handleChange('maxTier', e.target.value)}
                className={`w-full rounded-lg border ${errors.maxTier ? 'border-error-500' : 'border-border-color'} bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors`}
              />
              {errors.maxTier && (
                <p className="text-xs text-error-600 dark:text-error-400 mt-1">{errors.maxTier}</p>
              )}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-text-color mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full rounded-lg border border-border-color bg-surface px-4 py-2.5 text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="active">Active</option>
              <option value="ended">Ended</option>
            </select>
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
              disabled={isCreating || isUpdating}
              className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCreating || isUpdating ? 'Saving...' : isEditing ? 'Update Season' : 'Create Season'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
