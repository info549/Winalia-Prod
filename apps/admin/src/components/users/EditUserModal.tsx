"use client";

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import { editUserSchema, parseForm, FieldError } from '@/lib/validation';
import type { User } from '@/types';

interface EditUserModalProps {
  user: User;
  onClose: () => void;
  onEdit: (updates: { displayName: string; epicId: string }) => Promise<boolean>;
  isSubmitting: boolean;
}

export function EditUserModal({ user, onClose, onEdit, isSubmitting }: EditUserModalProps) {
  const [displayName, setDisplayName] = useState(user.displayName);
  const [epicId, setEpicId] = useState(user.epicId);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Update form when user changes
  useEffect(() => {
    setDisplayName(user.displayName);
    setEpicId(user.epicId);
  }, [user]);

  const clearFieldError = (field: string) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const result = parseForm(editUserSchema, { displayName, epicId });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const success = await onEdit({ displayName: result.data.displayName, epicId: result.data.epicId || '' });
    if (success) {
      onClose();
    }
  };

  return (
    <ModalShell
      isOpen={true}
      onClose={onClose}
      title="Edit User"
      description={`Editing ${user.username}`}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={() => {
              onClose();
              setErrors({});
            }}
            disabled={isSubmitting}
            className="w-full sm:w-auto rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSubmit()}
            disabled={isSubmitting}
            className="w-full sm:w-auto rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="editDisplayName"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Display Name (Required)
          </label>
          <input
            id="editDisplayName"
            type="text"
            value={displayName}
            onChange={(e) => {
              setDisplayName(e.target.value);
              clearFieldError('displayName');
            }}
            className={`w-full h-11 rounded-lg border ${
              errors.displayName ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
            } bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white`}
            aria-invalid={!!errors.displayName}
            aria-describedby={errors.displayName ? 'editDisplayName-error' : undefined}
          />
          <FieldError field="displayName" errors={errors} id="editDisplayName-error" />
        </div>
        <div>
          <label
            htmlFor="editEpicId"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Epic ID
          </label>
          <input
            id="editEpicId"
            type="text"
            value={epicId}
            onChange={(e) => setEpicId(e.target.value)}
            className="w-full h-11 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
          />
        </div>
      </form>
    </ModalShell>
  );
}
