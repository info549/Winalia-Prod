'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type PasswordChangeModalProps = {
  open: boolean;
  onClose: () => void;
  // Parent should perform the API call and return true/false to indicate success.
  // If the API returns an error message, pass it back via `apiError` prop.
  onSubmit: (payload: { currentPassword: string; newPassword: string }) => Promise<boolean> | boolean;
  apiError?: string | null;
  isSubmitting?: boolean;
};

type PasswordStrength = {
  label: 'Weak' | 'Medium' | 'Strong';
  score: 1 | 2 | 3;
  barColorClass: string;
  textColorClass: string;
};

function getPasswordStrength(password: string): PasswordStrength {
  const trimmed = password.trim();

  if (!trimmed) {
    return {
      label: 'Weak',
      score: 1,
      barColorClass: 'bg-red-500',
      textColorClass: 'text-red-400',
    };
  }

  let score = 0;

  if (trimmed.length >= 8) score += 1;
  if (/[A-Z]/.test(trimmed) && /[a-z]/.test(trimmed)) score += 1;
  if (/\d/.test(trimmed) || /[^A-Za-z0-9]/.test(trimmed)) score += 1;

  if (score <= 1) {
    return {
      label: 'Weak',
      score: 1,
      barColorClass: 'bg-red-500',
      textColorClass: 'text-red-400',
    };
  }

  if (score === 2) {
    return {
      label: 'Medium',
      score: 2,
      barColorClass: 'bg-amber-400',
      textColorClass: 'text-amber-300',
    };
  }

  return {
    label: 'Strong',
    score: 3,
    barColorClass: 'bg-emerald-400',
    textColorClass: 'text-emerald-300',
  };
}

export default function PasswordChangeModal({
  open,
  onClose,
  onSubmit,
  apiError,
  isSubmitting = false,
}: PasswordChangeModalProps) {
  const variants = useAccessibleVariants();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [touchedConfirm, setTouchedConfirm] = useState(false);
  const [didSucceed, setDidSucceed] = useState(false);

  useEffect(() => {
    if (open) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
      setTouchedConfirm(false);
      setDidSucceed(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open || !didSucceed) return;

    const timeoutId = window.setTimeout(() => {
      onClose();
    }, 2000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [open, didSucceed, onClose]);

  const strength = useMemo(() => getPasswordStrength(newPassword), [newPassword]);

  const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword;
  const isNewPasswordValid = newPassword.trim().length >= 8;
  const canSubmit =
    !!currentPassword.trim() && isNewPasswordValid && passwordsMatch && !isSubmitting && !didSucceed;

  const confirmError = touchedConfirm && !passwordsMatch ? 'Passwords do not match.' : null;

  const descriptionId = 'password-change-description';
  const confirmErrorId = 'password-confirm-error';
  const apiErrorId = 'password-api-error';
  const strengthLabelId = 'password-strength-label';

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!canSubmit) {
      setTouchedConfirm(true);
      return;
    }

    const ok = await onSubmit({ currentPassword: currentPassword.trim(), newPassword: newPassword.trim() });
    if (ok) {
      setDidSucceed(true);
    }
  };

  const renderPasswordField = (
    id: string,
    label: string,
    value: string,
    onChange: (value: string) => void,
    isVisible: boolean,
    setVisible: (next: boolean) => void,
    autoComplete: string,
    options?: {
      describedBy?: string;
      invalid?: boolean;
    },
  ) => {
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={id}
          className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
        >
          {label}
        </label>
        <div className="relative mt-1">
          <input
            id={id}
            type={isVisible ? 'text' : 'password'}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-2 pr-10 text-sm text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
            autoComplete={autoComplete}
            aria-label={label}
            aria-describedby={options?.describedBy}
            aria-invalid={options?.invalid ?? false}
          />
          <button
            type="button"
            onClick={() => setVisible(!isVisible)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-[11px] font-medium uppercase tracking-wide text-gray-400 hover:text-gray-600 dark:text-white/40 dark:hover:text-white/70"
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            aria-pressed={isVisible}
            aria-controls={id}
          >
            {isVisible ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <Modal open={open} onClose={onClose} title="Change password" descriptionId={descriptionId}>
      <motion.form
        onSubmit={handleSubmit}
        className="space-y-4"
        variants={variants.fadeInUp(8)}
        initial="hidden"
        animate="visible"
        aria-busy={isSubmitting}
      >
        <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70">
          Update your Winalia password. Make sure to choose a strong password that you do not use anywhere else.
        </p>

        {didSucceed && (
          <div
            className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200"
            role="status"
            aria-live="polite"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="flex-1">Password changed successfully.</span>
          </div>
        )}

        {renderPasswordField(
          'current-password',
          'Current password',
          currentPassword,
          setCurrentPassword,
          showCurrent,
          setShowCurrent,
          'current-password',
          { describedBy: descriptionId },
        )}

        <div className="space-y-1.5">
          {renderPasswordField(
            'new-password',
            'New password',
            newPassword,
            setNewPassword,
            showNew,
            setShowNew,
            'new-password',
            { describedBy: strengthLabelId },
          )}

          {/* Strength meter */}
          <div className="mt-1 flex items-center justify-between gap-3">
            <div className="flex-1">
              <div className="flex h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                {[1, 2, 3].map((segment) => (
                  <div
                    key={segment}
                    className={`flex-1 ${
                      strength.score >= segment ? strength.barColorClass : 'bg-transparent'
                    } ${segment > 1 ? 'ml-px' : ''}`}
                  />
                ))}
              </div>
            </div>
            <p id={strengthLabelId} className={`ml-2 text-xs font-medium ${strength.textColorClass}`} aria-live="polite">
              {strength.label}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          {renderPasswordField(
            'confirm-password',
            'Confirm new password',
            confirmPassword,
            (value) => {
              setConfirmPassword(value);
              if (!touchedConfirm) {
                setTouchedConfirm(true);
              }
            },
            showConfirm,
            setShowConfirm,
            'new-password',
            { describedBy: confirmError ? confirmErrorId : undefined, invalid: Boolean(confirmError) },
          )}
          {confirmError && (
            <p id={confirmErrorId} className="text-xs text-red-500" role="alert" aria-live="assertive">
              {confirmError}
            </p>
          )}
        </div>

        {apiError && (
          <p id={apiErrorId} className="text-xs text-red-500" role="alert" aria-live="assertive">
            {apiError}
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            disabled={isSubmitting || didSucceed}
            aria-label="Cancel password change"
          >
            Cancel
          </button>
          <button
            type={didSucceed ? 'button' : 'submit'}
            className="inline-flex items-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={!didSucceed && !canSubmit}
            aria-describedby={apiError ? apiErrorId : confirmError ? confirmErrorId : undefined}
            aria-label={didSucceed ? 'Close password change dialog' : 'Save new password'}
            onClick={didSucceed ? onClose : undefined}
          >
            {didSucceed ? 'Done' : isSubmitting ? 'Saving…' : 'Update password'}
          </button>
        </div>
      </motion.form>
    </Modal>
  );
}
