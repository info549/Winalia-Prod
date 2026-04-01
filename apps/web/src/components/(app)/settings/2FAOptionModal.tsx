'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type TwoFAProvider = 'icloud' | 'google';

export type TwoFAOptionModalProps = {
  open: boolean;
  onClose: () => void;
  onContinue: (provider: TwoFAProvider) => void;
  initialProvider?: TwoFAProvider | null;
};

const PROVIDER_OPTIONS: Array<{
  id: TwoFAProvider;
  label: string;
  description: string;
}> = [
  {
    id: 'icloud',
    label: 'iCloud Keychain',
    description: "Use Apple's built-in password manager to approve new sign-ins on your trusted devices.",
  },
  {
    id: 'google',
    label: 'Google Authenticator',
    description: 'Scan a QR code with the Google Authenticator app to generate time-based codes.',
  },
];

export default function TwoFAOptionModal({ open, onClose, onContinue, initialProvider }: TwoFAOptionModalProps) {
  const variants = useAccessibleVariants();
  const [selected, setSelected] = useState<TwoFAProvider | null>(initialProvider ?? null);

  useEffect(() => {
    if (open) {
      setSelected(initialProvider ?? null);
    }
  }, [open, initialProvider]);

  const descriptionId = 'twofa-option-description';
  const groupLabelId = 'twofa-group-label';

  const handleContinue = () => {
    if (!selected) return;
    onContinue(selected);
  };

  return (
    <Modal open={open} onClose={onClose} title="Enable Two-Factor Authentication" descriptionId={descriptionId}>
      <motion.div
        className="flex min-h-[60vh] flex-col justify-between space-y-6"
        variants={variants.fadeInUp(8)}
        initial="hidden"
        animate="visible"
        aria-live="polite"
      >
        <p id={descriptionId} className="text-base text-gray-500 dark:text-white/70 sm:text-sm">
          Add an extra layer of security by requiring a verification step when signing in to your Winalia account.
        </p>

        <fieldset aria-labelledby={groupLabelId} className="space-y-4">
          <legend id={groupLabelId} className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60">
            Choose a verification method
          </legend>

          <div className="space-y-3">
            {PROVIDER_OPTIONS.map((option) => {
              const isSelected = selected === option.id;

              return (
                <label
                  key={option.id}
                  htmlFor={`twofa-${option.id}`}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-3xl border px-4 py-4 text-sm transition focus-within:ring-2 focus-within:ring-winalia-violet/60 focus-within:ring-offset-0 sm:py-5 ${
                    isSelected
                      ? 'border-winalia-violet bg-winalia-violet/10 text-white'
                      : 'border-gray-200 bg-white/5 text-gray-900 dark:border-white/15 dark:text-white'
                  }`}
                >
                  <div className="flex flex-1 items-center gap-3">
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${
                        isSelected
                          ? 'border-winalia-violet bg-winalia-violet'
                          : 'border-gray-300 bg-transparent dark:border-white/30'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">{option.label}</p>
                      <p className="mt-0.5 text-xs text-gray-500 dark:text-white/60 sm:text-sm">
                        {option.description}
                      </p>
                    </div>
                  </div>

                  <input
                    id={`twofa-${option.id}`}
                    type="radio"
                    name="twofa-provider"
                    value={option.id}
                    checked={isSelected}
                    onChange={() => setSelected(option.id)}
                    className="sr-only"
                    aria-checked={isSelected}
                    aria-label={option.label}
                  />
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            aria-label="Cancel enabling two-factor authentication"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleContinue}
            disabled={!selected}
            className="inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Continue to two-factor setup"
          >
            Continue
          </button>
        </div>
      </motion.div>
    </Modal>
  );
}
