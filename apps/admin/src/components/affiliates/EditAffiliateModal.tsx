import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { Affiliate, AffiliateTier } from '@/types';

interface EditAffiliateModalProps {
  affiliate: Affiliate;
  onClose: () => void;
  onSave: (affiliateId: string, updates: {
    username?: string;
    displayName?: string;
    tier: AffiliateTier;
    commissionRate: number;
    customLink: string;
  }) => Promise<boolean>;
  isSubmitting?: boolean;
}

const tierOptions: { value: AffiliateTier; label: string; defaultCommission: number }[] = [
  { value: 'small_creator', label: 'Small Creator', defaultCommission: 15 },
  { value: 'big_creator', label: 'Big Creator', defaultCommission: 20 },
  { value: 'esport_team', label: 'Esport Team', defaultCommission: 15 },
];

export function EditAffiliateModal({
  affiliate,
  onClose,
  onSave,
  isSubmitting = false,
}: EditAffiliateModalProps) {
  const [formData, setFormData] = useState({
    username: affiliate.username || '',
    displayName: affiliate.displayName || '',
    tier: affiliate.tier,
    commissionRate: affiliate.commissionRate,
    customLink: affiliate.customLink || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleTierChange = (tier: AffiliateTier) => {
    const selectedTier = tierOptions.find(t => t.value === tier);
    setFormData({
      ...formData,
      tier,
      commissionRate: selectedTier?.defaultCommission || formData.commissionRate,
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customLink.trim()) {
      newErrors.customLink = 'Custom link is required';
    } else if (!formData.customLink.startsWith('https://')) {
      newErrors.customLink = 'Link must start with https://';
    }

    if (formData.commissionRate < 0 || formData.commissionRate > 100) {
      newErrors.commissionRate = 'Commission rate must be between 0 and 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    const success = await onSave(affiliate.id, formData);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl max-w-2xl w-full border border-gray-200 dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Edit Affiliate</h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Username
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="Enter username"
            />
          </div>

          {/* Display Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Display Name
            </label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="Enter display name"
            />
          </div>

          {/* Tier */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Affiliate Tier
            </label>
            <select
              value={formData.tier}
              onChange={(e) => handleTierChange(e.target.value as AffiliateTier)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm dark:border-gray-800 dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {tierOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Commission Rate */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Commission Rate (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={formData.commissionRate}
              onChange={(e) => setFormData({ ...formData, commissionRate: parseFloat(e.target.value) || 0 })}
              className={`w-full rounded-lg border ${
                errors.commissionRate ? 'border-error-500' : 'border-gray-200 dark:border-gray-800'
              } bg-white px-4 py-2.5 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500`}
              placeholder="Enter commission rate"
            />
            {errors.commissionRate && (
              <p className="text-xs text-error-500 mt-1">{errors.commissionRate}</p>
            )}
          </div>

          {/* Custom Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Custom Affiliate Link
            </label>
            <input
              type="url"
              value={formData.customLink}
              onChange={(e) => setFormData({ ...formData, customLink: e.target.value })}
              className={`w-full rounded-lg border ${
                errors.customLink ? 'border-error-500' : 'border-gray-200 dark:border-gray-800'
              } bg-white px-4 py-2.5 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500`}
              placeholder="https://winalia.gg/ref/affiliate_code"
            />
            {errors.customLink && (
              <p className="text-xs text-error-500 mt-1">{errors.customLink}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
