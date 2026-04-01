import React, { useState } from 'react';
import { Save, Check, X } from 'lucide-react';
import { parseForm } from '@/lib/validation/helpers';
import { securityFormSchema, type SecurityFormInput } from '@/lib/validation/schemas';
import { FieldError } from '@/lib/validation/FieldError';

interface SecurityFormProps {
  onSubmit: (data: { currentPassword: string; newPassword: string; confirmPassword: string }) => Promise<boolean>;
  isSubmitting: boolean;
}

export function SecurityForm({ onSubmit, isSubmitting }: SecurityFormProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const passwordStrength = {
    hasMinLength: newPassword.length >= 8,
    hasUpperCase: /[A-Z]/.test(newPassword),
    hasLowerCase: /[a-z]/.test(newPassword),
    hasNumber: /[0-9]/.test(newPassword),
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = parseForm(securityFormSchema, { currentPassword, newPassword, confirmPassword });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    const success = await onSubmit(result.data);
    
    if (success) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
      <div>
        <label htmlFor="currentPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Current Password
        </label>
        <input
          id="currentPassword"
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="mt-1 w-full h-10 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
          disabled={isSubmitting}
          aria-required="true"
          aria-invalid={!!errors.currentPassword}
        />
        <FieldError field="currentPassword" errors={errors} />
      </div>

      <div>
        <label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          New Password
        </label>
        <input
          id="newPassword"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="mt-1 w-full h-10 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
          disabled={isSubmitting}
          aria-required="true"
          aria-invalid={!!errors.newPassword}
        />
        <FieldError field="newPassword" errors={errors} />
        {newPassword && (
          <div className="mt-2 space-y-1">
            <p className="text-xs text-gray-600 dark:text-gray-400">Password strength:</p>
            <div className="flex items-center gap-2 text-xs">
              {passwordStrength.hasMinLength ? <Check className="w-3 h-3 text-success-500" /> : <X className="w-3 h-3 text-error-500" />}
              <span className={passwordStrength.hasMinLength ? 'text-success-600 dark:text-success-400' : 'text-gray-500'}>At least 8 characters</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {passwordStrength.hasUpperCase ? <Check className="w-3 h-3 text-success-500" /> : <X className="w-3 h-3 text-error-500" />}
              <span className={passwordStrength.hasUpperCase ? 'text-success-600 dark:text-success-400' : 'text-gray-500'}>Uppercase letter</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {passwordStrength.hasLowerCase ? <Check className="w-3 h-3 text-success-500" /> : <X className="w-3 h-3 text-error-500" />}
              <span className={passwordStrength.hasLowerCase ? 'text-success-600 dark:text-success-400' : 'text-gray-500'}>Lowercase letter</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {passwordStrength.hasNumber ? <Check className="w-3 h-3 text-success-500" /> : <X className="w-3 h-3 text-error-500" />}
              <span className={passwordStrength.hasNumber ? 'text-success-600 dark:text-success-400' : 'text-gray-500'}>Number</span>
            </div>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Confirm New Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="mt-1 w-full h-10 rounded-lg border border-gray-200 bg-transparent px-4 text-sm dark:border-gray-800 dark:text-white"
          disabled={isSubmitting}
          aria-required="true"
          aria-invalid={!!errors.confirmPassword}
        />
        <FieldError field="confirmPassword" errors={errors} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting || Object.keys(errors).length > 0}
        className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Save className="w-4 h-4" /> {isSubmitting ? 'Updating...' : 'Update Password'}
      </button>
    </form>
  );
}
