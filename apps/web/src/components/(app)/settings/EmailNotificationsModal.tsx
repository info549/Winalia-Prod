'use client';

import { KeyboardEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { toast } from 'sonner';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type EmailNotificationsModalProps = {
  open: boolean;
  onClose: () => void;
  initialSecurityAlerts: boolean;
  initialAccountActivity: boolean;
  onSave: (prefs: { securityAlerts: boolean; accountActivity: boolean }) => Promise<boolean | void> | boolean | void;
  isSaving?: boolean;
};

export default function EmailNotificationsModal({
  open,
  onClose,
  initialSecurityAlerts,
  initialAccountActivity,
  onSave,
  isSaving = false,
}: EmailNotificationsModalProps) {
  const variants = useAccessibleVariants();
  const shouldReduceMotion = useReducedMotion();
  const descriptionId = 'email-notifications-description';
  const securityLabelId = 'email-toggle-security';
  const securityDescriptionId = 'email-toggle-security-description';
  const accountLabelId = 'email-toggle-account';
  const accountDescriptionId = 'email-toggle-account-description';

  const [securityAlerts, setSecurityAlerts] = useState(initialSecurityAlerts);
  const [accountActivity, setAccountActivity] = useState(initialAccountActivity);

  useEffect(() => {
    if (!open) return;
    setSecurityAlerts(initialSecurityAlerts);
    setAccountActivity(initialAccountActivity);
  }, [open, initialSecurityAlerts, initialAccountActivity]);

  const hasChanges =
    securityAlerts !== initialSecurityAlerts || accountActivity !== initialAccountActivity;
  const canSave = hasChanges && !isSaving;

  const toastStyles = {
    success: {
      style: {
        background: 'linear-gradient(135deg, #7414FF 0%, #C91FB5 100%)',
        color: '#ffffff',
        border: '1px solid rgba(255,255,255,0.15)',
        boxShadow: '0 10px 30px rgba(13, 8, 35, 0.35)',
      },
    },
  } as const;

  const handleSave = async () => {
    if (!canSave) return;
    const result = await onSave({ securityAlerts, accountActivity });
    if (result === false) return;
    toast.success('Preferences updated', toastStyles.success);
    onClose();
  };

  const toggleSecurityAlerts = () => {
    setSecurityAlerts((prev) => !prev);
  };

  const toggleAccountActivity = () => {
    setAccountActivity((prev) => !prev);
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLDivElement>, toggleFn: () => void) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.currentTarget !== event.target) return;
    event.preventDefault();
    toggleFn();
  };

  const trackBase =
    'relative inline-flex h-9 w-14 items-center rounded-full border px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:h-10 sm:w-16';

  const trackClass = (isActive: boolean) =>
    `${trackBase} ${isActive ? 'border-emerald-400 bg-emerald-500/35' : 'border-gray-300 bg-gray-200 dark:border-white/15 dark:bg-black/40'}`;

  const thumbClass = (isActive: boolean, translateActive: string) => {
    const base = 'inline-block h-4 w-4 rounded-full bg-white shadow-sm sm:h-5 sm:w-5';
    const transition = shouldReduceMotion ? '' : ' transition-transform';
    const scale = isActive ? ' scale-100' : ' scale-95';
    const translate = isActive ? translateActive : ' translate-x-0';
    return `${base}${transition}${translate}${scale}`;
  };

  return (
    <Modal open={open} onClose={onClose} title="Email Notifications" descriptionId={descriptionId}>
      <motion.div
        className="flex min-h-[calc(100vh-2rem)] flex-col justify-between space-y-6 sm:min-h-[55vh]"
        variants={variants.fadeInUp(8)}
        initial="hidden"
        animate="visible"
        exit="hidden"
        aria-live="polite"
      >
        <div className="space-y-4">
          <p
            id={descriptionId}
            className="text-sm text-gray-500 dark:text-white/70 sm:text-base"
          >
            Manage security alerts and important account activity.
          </p>

          <div className="space-y-3 rounded-3xl border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5 sm:p-4">
            {/* Security alerts toggle */}
            <div
              className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3 dark:bg-black/20 sm:p-4"
              tabIndex={0}
              role="group"
              aria-labelledby={securityLabelId}
              aria-describedby={securityDescriptionId}
              onKeyDown={(event) => handleRowKeyDown(event, toggleSecurityAlerts)}
            >
              <div className="space-y-1">
                <p id={securityLabelId} className="text-sm font-semibold text-gray-900 dark:text-white">
                  Security alerts
                </p>
                <p id={securityDescriptionId} className="text-xs text-gray-600 dark:text-white/70 sm:text-sm">
                  Get an email when someone logs in, changes your password, or updates security settings.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSecurityAlerts}
                  className={trackClass(securityAlerts)}
                  role="switch"
                  aria-checked={securityAlerts}
                  aria-label="Toggle security alert emails"
                  aria-labelledby={`${securityLabelId} ${securityDescriptionId}`}
                >
                  <span className={thumbClass(securityAlerts, ' translate-x-5 sm:translate-x-7')} />
                </button>
                <span className="text-xs font-medium text-gray-600 dark:text-white/70">
                  {securityAlerts ? 'On' : 'Off'}
                </span>
              </div>
            </div>

            {/* Account activity toggle */}
            <div
              className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3 dark:bg-black/20 sm:p-4"
              tabIndex={0}
              role="group"
              aria-labelledby={accountLabelId}
              aria-describedby={accountDescriptionId}
              onKeyDown={(event) => handleRowKeyDown(event, toggleAccountActivity)}
            >
              <div className="space-y-1">
                <p id={accountLabelId} className="text-sm font-semibold text-gray-900 dark:text-white">
                  Account activity
                </p>
                <p id={accountDescriptionId} className="text-xs text-gray-600 dark:text-white/70 sm:text-sm">
                  Stay informed about matches, withdrawals, and important account changes.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleAccountActivity}
                  className={trackClass(accountActivity)}
                  role="switch"
                  aria-checked={accountActivity}
                  aria-label="Toggle account activity emails"
                  aria-labelledby={`${accountLabelId} ${accountDescriptionId}`}
                >
                  <span className={thumbClass(accountActivity, ' translate-x-5 sm:translate-x-7')} />
                </button>
                <span className="text-xs font-medium text-gray-600 dark:text-white/70">
                  {accountActivity ? 'On' : 'Off'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            aria-label="Close email notifications settings"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!canSave}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            aria-label="Save email notification preferences"
          >
            {isSaving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </motion.div>
    </Modal>
  );
}
