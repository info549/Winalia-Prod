'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SettingsSection from '@/components/(app)/settings/SettingsSection';
import VerificationModal, {
  type VerificationFormPayload,
} from '@/components/(app)/settings/VerificationModal';
import IdentityVerificationModal, {
  type IdentityVerificationPayload,
} from '@/components/(app)/settings/IdentityVerificationModal';
import AddressVerificationModal, {
  type AddressVerificationPayload,
} from '@/components/(app)/settings/AddressVerificationModal';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { UserSettingsData } from '@/lib/(app)/userSettingsData';

export type VerificationSettingsClientProps = {
  verification: UserSettingsData['verification'];
};

export default function VerificationSettingsClient({ verification }: VerificationSettingsClientProps) {
  const variants = useAccessibleVariants();
  const [levels, setLevels] = useState(verification.levels);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [isSubmittingVerification, setIsSubmittingVerification] = useState(false);
  const [isSubmittingIdentity, setIsSubmittingIdentity] = useState(false);
  const [isSubmittingAddress, setIsSubmittingAddress] = useState(false);

  const totalLevels = levels.length;
  const completedLevels = levels.filter((lvl) => lvl.status === 'verified').length;
  const progressPercent = (completedLevels / totalLevels) * 100;
  const hasAnyVerified = completedLevels > 0;

  const handleVerificationSubmit = async (payload: VerificationFormPayload) => {
    try {
      setIsSubmittingVerification(true);
      // TODO: Replace with Supabase verification mutation
      // Example: await supabase.from('user_verifications').insert({ level: 1, ...payload })
      await fetch('/api/user/verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }).catch(() => undefined);
    } finally {
      setIsSubmittingVerification(false);
    }

    setLevels((current) =>
      current.map((lvl) => {
        if (lvl.level === 1) {
          return { ...lvl, status: 'verified' };
        }
        if (lvl.level === 2 && lvl.status === 'locked') {
          // Unlock level 2 once level 1 is verified.
          return { ...lvl, status: 'pending' };
        }
        return lvl;
      }),
    );

    return true;
  };

  const handleIdentitySubmit = async (payload: IdentityVerificationPayload) => {
    try {
      setIsSubmittingIdentity(true);

      const formData = new FormData();
      formData.append('frontId', payload.frontIdFile);
      formData.append('backId', payload.backIdFile);

      // TODO: Replace with Supabase file upload + verification mutation
      // Example: Upload to storage, then insert verification record with file URLs
      // const { data: frontUrl } = await supabase.storage.from('id-documents').upload(...)
      // await supabase.from('user_verifications').insert({ level: 2, front_id_url: frontUrl, ... })
      await fetch('/api/user/verification/id', {
        method: 'POST',
        body: formData,
      }).catch(() => undefined);
    } finally {
      setIsSubmittingIdentity(false);
    }

    setLevels((current) =>
      current.map((lvl) => {
        if (lvl.level === 2) {
          return { ...lvl, status: 'verified' };
        }
        if (lvl.level === 3 && lvl.status === 'locked') {
          // Unlock level 3 once level 2 is verified.
          return { ...lvl, status: 'pending' };
        }
        return lvl;
      }),
    );

    return true;
  };

  const handleAddressSubmit = async (payload: AddressVerificationPayload) => {
    try {
      setIsSubmittingAddress(true);

      const formData = new FormData();
      formData.append('proof', payload.proofFile);

      // TODO: Replace with Supabase file upload + verification mutation
      // Example: Upload proof document to storage, then insert verification record
      // const { data: proofUrl } = await supabase.storage.from('address-proofs').upload(...)
      // await supabase.from('user_verifications').insert({ level: 3, proof_url: proofUrl, ... })
      await fetch('/api/user/verification/address', {
        method: 'POST',
        body: formData,
      }).catch(() => undefined);
    } finally {
      setIsSubmittingAddress(false);
    }

    setLevels((current) =>
      current.map((lvl) => (lvl.level === 3 ? { ...lvl, status: 'verified' } : lvl)),
    );

    return true;
  };

  return (
    <motion.div
      id="settings-panel-verification"
      role="tabpanel"
      aria-labelledby="settings-tab-verification"
      tabIndex={0}
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5 sm:space-y-6"
    >
      {/* Verification progress */}
      <motion.div 
        variants={variants.fadeInUp(10)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Verification status"
          description="Increase your verification level to unlock higher limits and more trusted matches."
        >
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              {hasAnyVerified ? (
                <p className="text-gray-600 dark:text-white/80">
                  You are currently{' '}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Level {completedLevels} verified
                  </span>
                  .
                </p>
              ) : (
                <p className="text-gray-600 dark:text-white/80">
                  You have not completed account verification yet.
                </p>
              )}
              <span
                className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
                aria-label="Verification status: Good standing"
                role="status"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Good standing
              </span>
            </div>

            <div className="space-y-1">
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Verification progress"
                className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-white/15"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose transition-[width] duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-gray-500 dark:text-white/50">
                {levels.map((lvl) => (
                  <span key={lvl.level}>Level {lvl.level}</span>
                ))}
              </div>
            </div>
          </div>
        </SettingsSection>
      </motion.div>

      {/* Levels */}
      <motion.div 
        variants={variants.fadeInUp(14)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Verification levels"
          description="Complete more steps to increase your account trust and unlock additional features."
        >
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {levels.map((lvl) => {
              const isVerified = lvl.status === 'verified';
              const isPending = lvl.status === 'pending';
              const isLevel1 = lvl.level === 1;
              const isLevel2 = lvl.level === 2;
              const isLevel3 = lvl.level === 3;

              const baseClasses =
                'flex flex-col justify-between rounded-2xl border p-3 text-xs shadow-sm sm:p-4 sm:text-sm';
              const stateClasses = isVerified
                ? 'border-emerald-300/60 bg-emerald-50/70 dark:border-emerald-400/40 dark:bg-emerald-500/5'
                : isPending
                  ? 'border-amber-300/60 bg-amber-50/70 dark:border-amber-400/40 dark:bg-amber-500/5'
                  : 'border-gray-300/70 bg-gray-50 opacity-80 dark:border-white/15 dark:bg-white/5';

              return (
                <motion.div
                  key={lvl.level}
                  className={`${baseClasses} ${stateClasses}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-600 dark:text-white/60">
                      Level {lvl.level}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{lvl.label}</p>
                    <p className="text-xs text-gray-600 dark:text-white/70">{lvl.description}</p>
                  </div>
                  <div className="mt-3">
                    {isVerified && (
                      <span className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-semibold text-white">
                        Verified
                      </span>
                    )}
                    {isPending && (
                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-full bg-amber-500 px-3 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:bg-amber-600"
                        aria-label={`Complete verification for level ${lvl.level}: ${lvl.label}`}
                        onClick={() => {
                          if (isLevel1) {
                            setShowVerificationModal(true);
                          }
                          if (isLevel2) {
                            setShowIdentityModal(true);
                          }
                          if (isLevel3) {
                            setShowAddressModal(true);
                          }
                        }}
                      >
                        Complete verification
                      </button>
                    )}
                    {!isVerified && !isPending && (
                      <span className="inline-flex items-center justify-center rounded-full bg-gray-200 px-3 py-1 text-[11px] font-semibold text-gray-600 dark:bg-white/10 dark:text-white/60">
                        Locked
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </SettingsSection>
      </motion.div>

      <VerificationModal
        open={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
        onSubmit={handleVerificationSubmit}
        isSubmitting={isSubmittingVerification}
      />

      <IdentityVerificationModal
        open={showIdentityModal}
        onClose={() => setShowIdentityModal(false)}
        onSubmit={handleIdentitySubmit}
        isSubmitting={isSubmittingIdentity}
      />

      <AddressVerificationModal
        open={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        onSubmit={handleAddressSubmit}
        isSubmitting={isSubmittingAddress}
      />

    </motion.div>
  );
}