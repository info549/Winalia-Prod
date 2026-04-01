import React, { useState } from 'react';
import { Shield, Key, Smartphone, MapPin, Clock, Check, X } from 'lucide-react';
import { parseForm } from '@/lib/validation/helpers';
import { securityFormSchema, type SecurityFormInput } from '@/lib/validation/schemas';
import { FieldError } from '@/lib/validation/FieldError';
import { PasswordStrengthMeter } from './security/PasswordStrengthMeter';
import { PasswordToggle } from './security/PasswordToggle';
import { SaveButton } from './common/SaveButton';

interface SecurityFormProps {
  onSubmit: (data: { currentPassword: string; newPassword: string; confirmPassword: string }) => Promise<boolean>;
  isSubmitting: boolean;
}

interface LoginHistory {
  id: string;
  date: Date;
  location: string;
  device: string;
  ip: string;
  status: 'success' | 'failed';
}

const mockLoginHistory: LoginHistory[] = [
  {
    id: '1',
    date: new Date(),
    location: 'New York, USA',
    device: 'Chrome on macOS',
    ip: '192.168.1.100',
    status: 'success',
  },
  {
    id: '2',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24),
    location: 'New York, USA',
    device: 'Safari on iOS',
    ip: '192.168.1.101',
    status: 'success',
  },
  {
    id: '3',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    location: 'Los Angeles, USA',
    device: 'Edge on Windows',
    ip: '203.0.113.45',
    status: 'failed',
  },
];

export function SecurityFormEnhanced({ onSubmit, isSubmitting }: SecurityFormProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSaveSuccess(false);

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
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Password Change Section */}
      <form onSubmit={handleSubmit} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
            <Key className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Change Password</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Update your password regularly for security</p>
          </div>
        </div>

        <div className="space-y-4">
          <PasswordToggle
            id="currentPassword"
            label="Current Password"
            value={currentPassword}
            onChange={setCurrentPassword}
            disabled={isSubmitting}
            error={errors.currentPassword}
            required
          />

          <div>
            <PasswordToggle
              id="newPassword"
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              disabled={isSubmitting}
              error={errors.newPassword}
              required
            />
            
            {newPassword && (
              <div className="mt-3">
                <PasswordStrengthMeter password={newPassword} />
              </div>
            )}
          </div>

          <PasswordToggle
            id="confirmPassword"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            disabled={isSubmitting}
            error={errors.confirmPassword}
            required
          />

          <div className="flex justify-end pt-2">
            <SaveButton
              isSubmitting={isSubmitting}
              isSuccess={saveSuccess}
              disabled={Object.keys(errors).length > 0}
            >
              Update Password
            </SaveButton>
          </div>
        </div>
      </form>

      {/* Two-Factor Authentication */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Two-Factor Authentication</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={twoFactorEnabled}
              onChange={(e) => setTwoFactorEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 dark:peer-focus:ring-brand-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-500"></div>
          </label>
        </div>

        {twoFactorEnabled && (
          <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900 dark:text-blue-300 mb-1">
                  2FA Setup Required
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  Scan the QR code with your authenticator app to complete setup. This feature will be available soon.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Login History */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Login Activity</h3>
        <div className="space-y-3">
          {mockLoginHistory.map((login) => (
            <div
              key={login.id}
              className="flex items-start gap-4 p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                login.status === 'success'
                  ? 'bg-success-100 dark:bg-success-500/20'
                  : 'bg-error-100 dark:bg-error-500/20'
              }`}>
                {login.status === 'success' ? (
                  <Check className="w-4 h-4 text-success-600 dark:text-success-400" />
                ) : (
                  <X className="w-4 h-4 text-error-600 dark:text-error-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">{login.device}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {login.location}
                      </span>
                      <span>{login.ip}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      login.status === 'success'
                        ? 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400'
                        : 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400'
                    }`}>
                      {login.status}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {formatDate(login.date)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
