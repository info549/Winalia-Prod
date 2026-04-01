'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, ShieldOff } from 'lucide-react';
import SettingsSection from '@/components/(app)/settings/SettingsSection';
import PasswordChangeModal from '@/components/(app)/settings/PasswordChangeModal';
import TwoFAOptionModal, { type TwoFAProvider } from '@/components/(app)/settings/2FAOptionModal';
import TwoFASetupModal from '@/components/(app)/settings/2FASetupModal';
import TwoFASuccessModal from '@/components/(app)/settings/2FASuccessModal';
import ICloud2FAModal from '@/components/(app)/settings/ICloud2FAModal';
import ActiveSessionsModal, { type ActiveSession } from '@/components/(app)/settings/ActiveSessionsModal';
import EmailNotificationsModal from '@/components/(app)/settings/EmailNotificationsModal';
import DeleteAccountModal from '@/components/(app)/settings/DeleteAccountModal';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { UserSettingsData } from '@/lib/(app)/userSettingsData';

export type SecuritySettingsClientProps = {
  security: UserSettingsData['security'];
};

function generateSecretForProvider(provider: TwoFAProvider): string {
  const base = provider === 'icloud' ? 'WINA' : 'AUTH';
  const randomSegment = () =>
    Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase();
  return `${base}-${randomSegment()}-${randomSegment()}`;
}

type DerivedSecurityStatus = {
  label: 'Good' | 'Needs attention' | 'At risk';
  description: string;
  badgeBgClass: string;
  badgeTextClass: string;
  dotClass: string;
  score: number;
};

function getDerivedSecurityStatus(security: UserSettingsData['security']): DerivedSecurityStatus {
  const { twoFactorEnabled, passwordLastChangedDays, activeSessionsCount, emailNotificationsEnabled } = security;

  const isPasswordVeryOld = passwordLastChangedDays > 365;
  const isPasswordOld = passwordLastChangedDays > 180;
  const hasManySessions = activeSessionsCount > 5;
  const hasSeveralSessions = activeSessionsCount > 3;

  if (!twoFactorEnabled && (isPasswordVeryOld || (isPasswordOld && hasManySessions))) {
    return {
      label: 'At risk',
      description:
        'Your account is vulnerable. Turn on two-factor authentication and update your password as soon as possible.',
      badgeBgClass: 'bg-rose-500/10 dark:bg-rose-500/15',
      badgeTextClass: 'text-rose-500 dark:text-rose-300',
      dotClass: 'bg-rose-400',
      score: 25,
    };
  }

  if (!twoFactorEnabled || isPasswordOld || hasSeveralSessions || !emailNotificationsEnabled) {
    return {
      label: 'Needs attention',
      description:
        'We recommend enabling two-factor authentication and reviewing your devices and password to improve security.',
      badgeBgClass: 'bg-amber-500/10 dark:bg-amber-500/15',
      badgeTextClass: 'text-amber-500 dark:text-amber-300',
      dotClass: 'bg-amber-400',
      score: 55,
    };
  }

  return {
    label: 'Good',
    description: 'Your account has strong protection enabled.',
    badgeBgClass: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    badgeTextClass: 'text-emerald-500 dark:text-emerald-300',
    dotClass: 'bg-emerald-400',
    score: 85,
  };
}

export default function SecuritySettingsClient({ security }: SecuritySettingsClientProps) {
  const variants = useAccessibleVariants();
  const [localTwoFactorEnabled, setLocalTwoFactorEnabled] = useState(security.twoFactorEnabled);
  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>(security.activeSessions ?? []);
  const [emailPreferences, setEmailPreferences] = useState(
    security.emailNotificationPreferences ?? { securityAlerts: true, accountActivity: true },
  );
  const activeSessionsCount = activeSessions.length || security.activeSessionsCount;
  const emailNotificationsEnabled = emailPreferences.securityAlerts || emailPreferences.accountActivity;
  const derivedStatus = useMemo(
    () =>
      getDerivedSecurityStatus({
        ...security,
        twoFactorEnabled: localTwoFactorEnabled,
        activeSessionsCount,
        emailNotificationsEnabled,
      }),
    [security, localTwoFactorEnabled, activeSessionsCount, emailNotificationsEnabled],
  );

  const StatusIcon =
    derivedStatus.label === 'Good'
      ? ShieldCheck
      : derivedStatus.label === 'Needs attention'
        ? ShieldAlert
        : ShieldOff;

  const barColorClass =
    derivedStatus.label === 'Good'
      ? 'bg-emerald-400'
      : derivedStatus.label === 'Needs attention'
        ? 'bg-amber-400'
        : 'bg-rose-400';

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordApiError, setPasswordApiError] = useState<string | null>(null);
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);

  const [isTwoFAOptionOpen, setIsTwoFAOptionOpen] = useState(false);
  const [isTwoFASetupOpen, setIsTwoFASetupOpen] = useState(false);
  const [isTwoFASuccessOpen, setIsTwoFASuccessOpen] = useState(false);
  const [isICloudTwoFAOpen, setIsICloudTwoFAOpen] = useState(false);
  const [isSessionsModalOpen, setIsSessionsModalOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<TwoFAProvider | null>(null);
  const [twoFASecret, setTwoFASecret] = useState('WINA-1A2B-3C4D');
  const [twoFAApiError, setTwoFAApiError] = useState<string | null>(null);
  const [isVerifyingTwoFA, setIsVerifyingTwoFA] = useState(false);
  const [revokingSessionId, setRevokingSessionId] = useState<string | null>(null);
  const [revokingOtherSessions, setRevokingOtherSessions] = useState(false);
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [isSavingNotifications, setIsSavingNotifications] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  const handleDeleteAccount = async () => {
    try {
      setIsDeletingAccount(true);
      // TODO: Replace with Supabase account deletion
      // Example: await supabase.rpc('delete_user_account')
      // This should handle cascading deletes for user data
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log('Account deletion requested');
    } finally {
      setIsDeletingAccount(false);
      setIsDeleteModalOpen(false);
    }
  };

  return (
    <motion.div
      id="settings-panel-security"
      role="tabpanel"
      aria-labelledby="settings-tab-security"
      tabIndex={0}
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-6"
    >
      <PasswordChangeModal
        open={isPasswordModalOpen}
        onClose={() => {
          if (isSubmittingPassword) return;
          setIsPasswordModalOpen(false);
          setPasswordApiError(null);
        }}
        onSubmit={async ({ currentPassword, newPassword }) => {
          try {
            setIsSubmittingPassword(true);
            setPasswordApiError(null);

            // TODO: Replace with Supabase auth password update
            // Example: await supabase.auth.updateUser({ password: newPassword })
            const response = await fetch('/api/user/password', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ currentPassword, newPassword }),
            });

            if (!response.ok) {
              let message = 'Unable to update password. Please try again.';
              try {
                const data = await response.json();
                if (typeof data?.message === 'string') {
                  message = data.message;
                }
              } catch {
                // ignore JSON parse errors and use default message
              }
              setPasswordApiError(message);
              return false;
            }

            setPasswordApiError(null);
            return true;
          } catch {
            setPasswordApiError('Network error. Please check your connection and try again.');
            return false;
          } finally {
            setIsSubmittingPassword(false);
          }
        }}
        apiError={passwordApiError}
        isSubmitting={isSubmittingPassword}
      />

      <TwoFAOptionModal
        open={isTwoFAOptionOpen}
        onClose={() => setIsTwoFAOptionOpen(false)}
        initialProvider={selectedProvider}
        onContinue={(provider) => {
          setSelectedProvider(provider);
          setTwoFAApiError(null);
          setIsTwoFAOptionOpen(false);

          if (provider === 'google') {
            setTwoFASecret(generateSecretForProvider(provider));
            setIsTwoFASetupOpen(true);
          } else {
            setIsICloudTwoFAOpen(true);
          }
        }}
      />

      <ICloud2FAModal
        open={isICloudTwoFAOpen}
        onClose={() => setIsICloudTwoFAOpen(false)}
        onConfirm={() => {
          setIsICloudTwoFAOpen(false);
          setIsTwoFASuccessOpen(true);
          setLocalTwoFactorEnabled(true);
        }}
      />

      <TwoFASetupModal
        open={isTwoFASetupOpen}
        onClose={() => {
          if (isVerifyingTwoFA) return;
          setIsTwoFASetupOpen(false);
        }}
        appName="Google Authenticator"
        secretKey={twoFASecret}
        onVerify={async (code) => {
          try {
            setIsVerifyingTwoFA(true);
            setTwoFAApiError(null);

            // TODO: Replace with Supabase 2FA verification
            // Example: await supabase.rpc('verify_totp', { code })
            await new Promise((resolve) => setTimeout(resolve, 900));

            if (code === '000000') {
              setTwoFAApiError('This code looks incorrect. Try generating a fresh code in your authenticator app.');
              return false;
            }

            setIsTwoFASetupOpen(false);
            setIsTwoFASuccessOpen(true);
            setLocalTwoFactorEnabled(true);
            return true;
          } catch {
            setTwoFAApiError('Unable to verify right now. Please try again.');
            return false;
          } finally {
            setIsVerifyingTwoFA(false);
          }
        }}
        onResend={() => {
          setTwoFASecret(generateSecretForProvider(selectedProvider ?? 'google'));
        }}
        isVerifying={isVerifyingTwoFA}
        apiError={twoFAApiError}
      />

      <TwoFASuccessModal open={isTwoFASuccessOpen} onClose={() => setIsTwoFASuccessOpen(false)} />
      <ActiveSessionsModal
        open={isSessionsModalOpen}
        sessions={activeSessions}
        onClose={() => setIsSessionsModalOpen(false)}
        onRevoke={async (id) => {
          setRevokingSessionId(id);
          // TODO: Replace with Supabase session revoke
          // Example: await supabase.rpc('revoke_session', { session_id: id })
          await new Promise((resolve) => setTimeout(resolve, 400));
          setActiveSessions((prev) => prev.filter((session) => session.id !== id));
          setRevokingSessionId(null);
        }}
        onRevokeOthers={async () => {
          setRevokingOtherSessions(true);
          // TODO: Replace with Supabase revoke all other sessions
          // Example: await supabase.rpc('revoke_other_sessions')
          await new Promise((resolve) => setTimeout(resolve, 500));
          setActiveSessions((prev) => prev.filter((session) => session.isCurrent));
          setRevokingOtherSessions(false);
        }}
        isRevokingId={revokingSessionId}
        isRevokingOthers={revokingOtherSessions}
      />
      <EmailNotificationsModal
        open={isNotificationsModalOpen}
        onClose={() => {
          if (isSavingNotifications) return;
          setIsNotificationsModalOpen(false);
        }}
        initialSecurityAlerts={emailPreferences.securityAlerts}
        initialAccountActivity={emailPreferences.accountActivity}
        onSave={async (prefs) => {
          try {
            setIsSavingNotifications(true);
            // TODO: Replace with Supabase notification preferences update
            // Example: await supabase.from('user_preferences').update({ email_notifications: prefs }).eq('user_id', userId)
            const response = await fetch('/api/user/email-notifications', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(prefs),
            });
            if (!response.ok) {
              return false;
            }
            setEmailPreferences(prefs);
            return true;
          } catch (error) {
            console.error('Failed to update email notifications', error);
            return false;
          } finally {
            setIsSavingNotifications(false);
          }
        }}
        isSaving={isSavingNotifications}
      />
      <DeleteAccountModal
        open={isDeleteModalOpen}
        onClose={() => {
          if (isDeletingAccount) return;
          setIsDeleteModalOpen(false);
        }}
        onConfirm={handleDeleteAccount}
        isDeleting={isDeletingAccount}
      />

      {/* Security settings list */}
      <motion.div 
        variants={variants.fadeInUp(10)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Security settings"
          description="Manage sign-in, multi-factor authentication, and session activity."
        >
          <div className="divide-y divide-gray-200 dark:divide-white/10">
            {/* Password */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 sm:py-3.5">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Password</p>
                <p className="text-xs text-gray-500 dark:text-white/60 sm:text-sm">
                  Last changed {security.passwordLastChangedDays} days ago
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
                aria-label="Change password"
                onClick={() => setIsPasswordModalOpen(true)}
              >
                Change
              </button>
            </div>

            {/* Two-factor authentication */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 sm:py-3.5">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">
                  Two-factor authentication
                </p>
                <p className="text-xs text-gray-500 dark:text-white/60 sm:text-sm">
                  Extra security using your email or authenticator app.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300">
                  {localTwoFactorEnabled ? 'Enabled' : 'Disabled'}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
                  aria-label="Manage two-factor authentication"
                  onClick={() => {
                    setIsTwoFAOptionOpen(true);
                    setSelectedProvider(localTwoFactorEnabled ? 'google' : null);
                  }}
                >
                  {localTwoFactorEnabled ? 'Manage' : 'Enable'}
                </button>
              </div>
            </div>

            {/* Active sessions */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 sm:py-3.5">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Active sessions</p>
                <p className="text-xs text-gray-500 dark:text-white/60 sm:text-sm">
                  You are currently logged in on {activeSessionsCount} device
                  {activeSessionsCount === 1 ? '' : 's'}.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
                aria-label="Review active sessions"
                onClick={() => setIsSessionsModalOpen(true)}
              >
                Manage
              </button>
            </div>

            {/* Email notifications */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 sm:py-3.5">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Email notifications</p>
                <p className="text-xs text-gray-500 dark:text-white/60 sm:text-sm">
                  Security alerts and important account activity.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
                aria-label="Configure email notifications"
                onClick={() => setIsNotificationsModalOpen(true)}
              >
                {emailNotificationsEnabled ? 'Configure' : 'Enable'}
              </button>
            </div>
          </div>
        </SettingsSection>
      </motion.div>

      {/* Danger zone */}
      <motion.div 
        variants={variants.fadeInUp(18)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Danger zone"
          description="Permanently delete your account and all associated data."
          className="border-red-200 bg-red-50/70 dark:border-red-500/40 dark:bg-red-500/5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-red-700 dark:text-red-300 sm:text-base">Delete account</p>
              <p className="mt-1 text-xs text-red-600/90 dark:text-red-200/90 sm:text-sm">
                This action is permanent and cannot be undone. You will lose access to all matches, rewards, and
                rankings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(true)}
              className="inline-flex items-center rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600"
              aria-label="Delete Winalia account"
            >
              Delete account
            </button>
          </div>
        </SettingsSection>
      </motion.div>
    </motion.div>
  );
}