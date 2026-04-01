"use client";

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import { staffFormSchema, staffEditSchema, parseForm, FieldError } from '@/lib/validation';
import type { StaffMember, StaffRole } from '@/types';

interface StaffFormModalProps {
  mode: 'add' | 'edit';
  staff?: StaffMember;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; role: StaffRole }) => Promise<boolean>;
  isSubmitting: boolean;
}

export function StaffFormModal({
  mode,
  staff,
  onClose,
  onSubmit,
  isSubmitting,
}: StaffFormModalProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'moderator' as StaffRole,
  });

  // Initialize form data when editing
  useEffect(() => {
    if (mode === 'edit' && staff) {
      setFormData({
        name: staff.name,
        email: staff.email,
        role: staff.role,
      });
    }
  }, [mode, staff]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const schema = isEditMode ? staffEditSchema : staffFormSchema;
    const payload = isEditMode ? { role: formData.role } : formData;

    const result = parseForm(schema, payload);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const submitData = isEditMode
      ? { name: formData.name, email: formData.email, role: result.data.role as StaffRole }
      : result.data as { name: string; email: string; role: StaffRole };

    const success = await onSubmit(submitData);
    
    if (success) {
      setFormData({ name: '', email: '', role: 'moderator' });
      onClose();
    }
  };

  const handleClose = () => {
    setErrors({});
    setFormData({ name: '', email: '', role: 'moderator' });
    onClose();
  };

  const isEditMode = mode === 'edit';

  const clearFieldError = (field: string) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <ModalShell
      isOpen={true}
      onClose={handleClose}
      title={isEditMode ? 'Edit Staff Role' : 'Add Staff Member'}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="w-full sm:w-auto rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSubmit()}
            disabled={isSubmitting}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isEditMode ? 'Updating...' : 'Adding...'}
              </>
            ) : (
              isEditMode ? 'Update Role' : 'Add Staff Member'
            )}
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="staffName" className="text-sm text-gray-500 dark:text-gray-400">
            Name {!isEditMode && '(Required)'}
          </label>
          <input
            id="staffName"
            type="text"
            className={`mt-1 w-full h-11 rounded-lg border ${
              errors.name ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
            } ${
              isEditMode ? 'bg-gray-100 dark:bg-gray-800' : 'bg-transparent'
            } px-4 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:text-white`}
            placeholder="Enter name"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              clearFieldError('name');
            }}
            disabled={isEditMode}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'staffName-error' : undefined}
          />
          <FieldError field="name" errors={errors} id="staffName-error" />
        </div>

        <div>
          <label htmlFor="staffEmail" className="text-sm text-gray-500 dark:text-gray-400">
            Email {!isEditMode && '(Required)'}
          </label>
          <input
            id="staffEmail"
            type="email"
            className={`mt-1 w-full h-11 rounded-lg border ${
              errors.email ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
            } ${
              isEditMode ? 'bg-gray-100 dark:bg-gray-800' : 'bg-transparent'
            } px-4 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:text-white`}
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              clearFieldError('email');
            }}
            disabled={isEditMode}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'staffEmail-error' : undefined}
          />
          <FieldError field="email" errors={errors} id="staffEmail-error" />
        </div>

        <div>
          <label htmlFor="staffRole" className="text-sm text-gray-500 dark:text-gray-400">
            Role
          </label>
          <select
            id="staffRole"
            className="mt-1 w-full h-11 rounded-lg border border-gray-200 bg-transparent px-4 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:text-white"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value as StaffRole })}
          >
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
            <option value="management">Management</option>
          </select>
        </div>
      </form>
    </ModalShell>
  );
}
