"use client";

import React, { useState } from 'react';
import { Shield, Plus, Edit2, Trash2, Copy, Check } from 'lucide-react';

interface PermissionTemplate {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  usageCount: number;
  createdAt: string;
}

interface PermissionTemplatesProps {
  templates?: PermissionTemplate[];
  onCreateTemplate?: () => void;
  onEditTemplate?: (template: PermissionTemplate) => void;
  onDeleteTemplate?: (templateId: string) => void;
  onApplyTemplate?: (templateId: string) => void;
  onDuplicateTemplate?: (templateId: string) => void;
}

export default function PermissionTemplates({
  templates = [],
  onCreateTemplate,
  onEditTemplate,
  onDeleteTemplate,
  onApplyTemplate,
  onDuplicateTemplate,
}: PermissionTemplatesProps) {
  const [appliedTemplate, setAppliedTemplate] = useState<string | null>(null);

  const mockTemplates: PermissionTemplate[] = templates.length > 0 ? templates : [
    {
      id: '1',
      name: 'Content Manager',
      description: 'Full access to blog and content management',
      permissions: ['blog:create', 'blog:edit', 'blog:delete', 'blog:publish', 'media:upload'],
      usageCount: 8,
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      name: 'Match Administrator',
      description: 'Manage matches and disputes',
      permissions: ['matches:view', 'matches:edit', 'matches:assign', 'disputes:resolve'],
      usageCount: 5,
      createdAt: '2024-01-20',
    },
    {
      id: '3',
      name: 'Support Agent',
      description: 'Handle user support and tickets',
      permissions: ['support:view', 'support:respond', 'users:view', 'kyc:review'],
      usageCount: 12,
      createdAt: '2024-02-01',
    },
  ];

  const handleApply = (templateId: string) => {
    if (onApplyTemplate) {
      onApplyTemplate(templateId);
      setAppliedTemplate(templateId);
      setTimeout(() => setAppliedTemplate(null), 2000);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Permission Templates
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Reusable permission sets for quick assignment
          </p>
        </div>
        {onCreateTemplate && (
          <button
            onClick={onCreateTemplate}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Create Template
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTemplates.map((template) => (
          <div
            key={template.id}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="flex items-center gap-1">
                {onEditTemplate && (
                  <button
                    onClick={() => onEditTemplate(template)}
                    className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    title="Edit template"
                  >
                    <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                )}
                {onDuplicateTemplate && (
                  <button
                    onClick={() => onDuplicateTemplate(template.id)}
                    className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    title="Duplicate template"
                  >
                    <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                )}
                {onDeleteTemplate && (
                  <button
                    onClick={() => onDeleteTemplate(template.id)}
                    className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    title="Delete template"
                  >
                    <Trash2 className="w-4 h-4 text-error-600 dark:text-error-400" />
                  </button>
                )}
              </div>
            </div>

            <div className="mb-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {template.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {template.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Permissions</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {template.permissions.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-1">
                {template.permissions.slice(0, 3).map((permission, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-md bg-brand-100 dark:bg-brand-900/30 text-xs font-medium text-brand-700 dark:text-brand-300"
                  >
                    {permission.split(':')[1]}
                  </span>
                ))}
                {template.permissions.length > 3 && (
                  <span className="px-2 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-xs font-medium text-gray-700 dark:text-gray-300">
                    +{template.permissions.length - 3}
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Used by {template.usageCount} staff
                  </span>
                </div>
                {onApplyTemplate && (
                  <button
                    onClick={() => handleApply(template.id)}
                    disabled={appliedTemplate === template.id}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      appliedTemplate === template.id
                        ? 'bg-success-600 text-white'
                        : 'bg-brand-600 text-white hover:bg-brand-700'
                    }`}
                  >
                    {appliedTemplate === template.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        Applied
                      </>
                    ) : (
                      'Apply Template'
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {mockTemplates.length === 0 && (
        <div className="text-center py-12">
          <Shield className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 mb-4">No permission templates created yet</p>
          {onCreateTemplate && (
            <button
              onClick={onCreateTemplate}
              className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
            >
              Create Your First Template
            </button>
          )}
        </div>
      )}
    </div>
  );
}
