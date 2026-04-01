'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import SettingsSection from '@/components/(app)/settings/SettingsSection';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { UserSettingsData } from '@/lib/(app)/userSettingsData';
import EmailConfirmModal from '@/components/(app)/settings/EmailConfirmModal';
import EmailSentModal from '@/components/(app)/settings/EmailSentModal';
import LegalNameSupportModal from '@/components/(app)/settings/LegalNameSupportModal';
import CountrySupportModal from '@/components/(app)/settings/CountrySupportModal';

export type AccountSettingsClientProps = {
  account: UserSettingsData['account'];
};

export default function AccountSettingsClient({ account }: AccountSettingsClientProps) {
  const [copied, setCopied] = useState(false);
  const [localAccount, setLocalAccount] = useState(account);
  const variants = useAccessibleVariants();
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSent, setShowSent] = useState(false);
  const [newEmail, setNewEmail] = useState(account.email);
  const [showLegalNameModal, setShowLegalNameModal] = useState(false);
  const [showCountryModal, setShowCountryModal] = useState(false);

  const toastStyles = {
    success: {
      style: {
        background: 'linear-gradient(135deg, #7414FF 0%, #C91FB5 100%)',
        color: '#ffffff',
        border: '1px solid rgba(255,255,255,0.15)',
        boxShadow: '0 10px 30px rgba(13, 8, 35, 0.35)',
      },
    },
    error: {
      style: {
        background: '#201428',
        color: '#FFD2F6',
        border: '1px solid rgba(201, 31, 181, 0.35)',
        boxShadow: '0 10px 30px rgba(5, 5, 10, 0.65)',
      },
    },
  };

  const handleCopyReferral = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(account.referralCode);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
      }
    } catch (error) {
      console.error('Failed to copy referral code', error);
    }
  };

  const handleEmailEditClick = () => {
    setNewEmail(localAccount.email);
    setShowConfirm(true);
  };

  const handleLegalNameClick = () => {
    setShowLegalNameModal(true);
  };

  const handleCountryClick = () => {
    setShowCountryModal(true);
  };

  const handleConfirmEmail = async (email: string) => {
    setNewEmail(email);
    try {
      const response = await fetch('/api/settings/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send verification email');
      }
      
      toast.success('Verification email sent', toastStyles.success);
    } catch (error) {
      console.error('Email update failed', error);
      toast.error('Something went wrong while sending the email', toastStyles.error);
      return; // Don't update local state on error
    } finally {
      setLocalAccount((prev) => ({ ...prev, email }));
      setShowConfirm(false);
      setShowSent(true);
    }
  };

  const handleResend = async () => {
    try {
      const response = await fetch('/api/settings/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newEmail, resend: true }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to resend verification email');
      }
      
      toast.success('Verification email resent', toastStyles.success);
    } catch (error) {
      console.error('Email resend failed', error);
      toast.error('Unable to resend verification email', toastStyles.error);
    }
  };

  return (
    <motion.div
      id="settings-panel-account"
      role="tabpanel"
      aria-labelledby="settings-tab-account"
      tabIndex={0}
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5 sm:space-y-6"
    >
      {/* Personal information */}
      <motion.div 
        variants={variants.fadeInUp(10)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Personal information"
          description="Update how your name and contact details appear across Winalia."
        >
          <div className="divide-y divide-gray-200 dark:divide-white/10">
            {[
              { label: 'Display name', value: localAccount.username, editable: false },
              { label: 'Email', value: localAccount.email, editable: true },
              { label: 'Legal name', value: localAccount.legalName, editable: true },
              { label: 'Country', value: localAccount.country, editable: true },
            ].map((field) => (
              <div
                key={field.label}
                className="flex items-center justify-between gap-3 py-3.5 text-sm sm:py-4"
              >
                <span className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/50">
                  {field.label}
                </span>
                <div className="flex items-center gap-3">
                  <span className="truncate text-sm font-semibold text-gray-900 dark:text-white sm:text-base">
                    {field.value}
                  </span>
                  {field.editable && (
                    <button
                      type="button"
                      className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
                      onClick={
                        field.label === 'Email'
                          ? handleEmailEditClick
                          : field.label === 'Legal name'
                            ? handleLegalNameClick
                            : field.label === 'Country'
                              ? handleCountryClick
                            : undefined
                      }
                      aria-label={`Edit ${field.label}`}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SettingsSection>
      </motion.div>

      <EmailConfirmModal
        open={showConfirm}
        currentEmail={localAccount.email}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmEmail}
      />
      <EmailSentModal
        open={showSent}
        email={newEmail}
        onClose={() => setShowSent(false)}
        onResend={handleResend}
      />
      <LegalNameSupportModal
        open={showLegalNameModal}
        onClose={() => setShowLegalNameModal(false)}
      />
      <CountrySupportModal
        open={showCountryModal}
        onClose={() => setShowCountryModal(false)}
      />
    </motion.div>
  );
}