'use client';

import React, { useState } from 'react';
import { Save, Trash2, Eye, Copy } from 'lucide-react';
import { mockData } from '@/lib/battlePass/mockData';
import { useToast } from '@/lib/toast';
import type { SeasonTemplate } from '@/types/battlePass';

export function SeasonTemplates() {
  const { addToast } = useToast();
  const [templates] = useState<SeasonTemplate[]>(mockData.templates);
  const [selectedTemplate, setSelectedTemplate] = useState<SeasonTemplate | null>(null);

  const handleSaveAsTemplate = () => {
    // TODO: Implement save current season as template
    addToast({ 
      type: 'success', 
      title: 'Template Saved', 
      message: 'Current season configuration saved as template' 
    });
  };

  const handleApplyTemplate = (template: SeasonTemplate) => {
    // TODO: Implement apply template to new season
    addToast({ 
      type: 'success', 
      title: 'Template Applied', 
      message: `Applied "${template.name}" template` 
    });
  };

  const handleDeleteTemplate = (templateId: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;
    
    // TODO: Implement delete template
    addToast({ 
      type: 'success', 
      title: 'Template Deleted', 
      message: 'Template has been removed' 
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-color">Season Templates</h3>
          <p className="text-sm text-text-color-secondary mt-1">
            Save and reuse season configurations
          </p>
        </div>
        <button
          onClick={handleSaveAsTemplate}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
        >
          <Save className="w-4 h-4" />
          Save Current as Template
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className="rounded-xl border border-border-color bg-surface p-5 hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h4 className="text-base font-semibold text-text-color mb-1">
                  {template.name}
                </h4>
                <p className="text-sm text-text-color-secondary">
                  {template.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg bg-surface-alt p-3">
                <p className="text-xs text-text-color-muted mb-1">Total Tiers</p>
                <p className="text-lg font-bold text-text-color">{template.tiers.length}</p>
              </div>
              <div className="rounded-lg bg-surface-alt p-3">
                <p className="text-xs text-text-color-muted mb-1">Total Rewards</p>
                <p className="text-lg font-bold text-text-color">
                  {template.tiers.reduce((acc, tier) => acc + tier.rewards.length, 0)}
                </p>
              </div>
            </div>

            <div className="text-xs text-text-color-secondary mb-4">
              Created {formatDate(template.createdAt)}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedTemplate(template)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-alt hover:bg-surface-hover text-text-color-secondary hover:text-text-color transition-colors text-sm font-medium"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview
              </button>
              <button
                onClick={() => handleApplyTemplate(template)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white transition-colors text-sm font-medium"
              >
                <Copy className="w-3.5 h-3.5" />
                Apply
              </button>
              <button
                onClick={() => handleDeleteTemplate(template.id)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-error-600/10 hover:bg-error-600/20 text-error-600 dark:text-error-400 transition-colors text-sm font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <>
          <div
            className="fixed inset-0 z-[999998] bg-black/50"
            onClick={() => setSelectedTemplate(null)}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl">
            <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-border-color px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-text-color">{selectedTemplate.name}</h3>
                <p className="text-sm text-text-color-secondary">{selectedTemplate.description}</p>
              </div>
              <button
                onClick={() => setSelectedTemplate(null)}
                className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-text-color mb-3">Tiers & Rewards</h4>
              <div className="space-y-2">
                {selectedTemplate.tiers.map((tier) => (
                  <div
                    key={tier.tier}
                    className="rounded-lg border border-border-color bg-surface-alt p-3"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-text-color">
                        Tier {tier.tier}
                      </span>
                      <span className="text-xs text-text-color-muted">
                        {tier.xpRequired.toLocaleString()} XP
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tier.rewards.map((reward, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            reward.isPremium
                              ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {reward.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
