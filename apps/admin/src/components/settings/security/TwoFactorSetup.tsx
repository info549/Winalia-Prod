import React, { useState } from 'react';
import { Shield, Copy, Download, Check, X } from 'lucide-react';
import { use2FASetup } from '@/hooks/settings/use2FASetup';
import { useToast } from '@/lib/toast';

interface TwoFactorSetupProps {
  isEnabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export function TwoFactorSetup({ isEnabled, onToggle }: TwoFactorSetupProps) {
  const [showSetup, setShowSetup] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const { initiate2FASetup, verify2FACode, disable2FA, regenerateBackupCodes, isEnabling, isDisabling, setupData } = use2FASetup();
  const { addToast } = useToast();

  const handleEnable = async () => {
    const data = await initiate2FASetup();
    if (data) {
      setShowSetup(true);
    }
  };

  const handleVerify = async () => {
    const success = await verify2FACode(verificationCode);
    if (success) {
      setShowSetup(false);
      setShowBackupCodes(true);
      onToggle(true);
    }
  };

  const handleDisable = async () => {
    const password = prompt('Enter your password to disable 2FA:');
    if (password) {
      const success = await disable2FA(password);
      if (success) {
        onToggle(false);
      }
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    addToast({
      type: 'success',
      title: 'Copied',
      message: 'Copied to clipboard',
    });
  };

  const downloadBackupCodes = () => {
    if (!setupData?.backupCodes) return;
    
    const content = setupData.backupCodes.join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '2fa-backup-codes.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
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
            checked={isEnabled}
            onChange={(e) => e.target.checked ? handleEnable() : handleDisable()}
            disabled={isEnabling || isDisabling}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 dark:peer-focus:ring-brand-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-500"></div>
        </label>
      </div>

      {/* Setup Modal */}
      {showSetup && setupData && (
        <>
          <div className="fixed inset-0 z-[999998] bg-black/50" onClick={() => setShowSetup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-md">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Setup 2FA</h3>
                <button onClick={() => setShowSetup(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Scan this QR code with your authenticator app
                  </p>
                  <div className="w-48 h-48 mx-auto bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <img src={setupData.qrCode} alt="QR Code" className="w-full h-full" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Or enter this code manually:
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-mono">
                      {setupData.secret}
                    </code>
                    <button
                      onClick={() => copyToClipboard(setupData.secret)}
                      className="p-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Enter verification code:
                  </label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="000000"
                    maxLength={6}
                    className="w-full h-10 px-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-center text-lg font-mono"
                  />
                </div>

                <button
                  onClick={handleVerify}
                  disabled={verificationCode.length !== 6 || isEnabling}
                  className="w-full px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEnabling ? 'Verifying...' : 'Verify & Enable'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Backup Codes Modal */}
      {showBackupCodes && setupData && (
        <>
          <div className="fixed inset-0 z-[999998] bg-black/50" onClick={() => setShowBackupCodes(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-md">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Backup Codes</h3>
                <button onClick={() => setShowBackupCodes(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Save these backup codes in a safe place. You can use them to access your account if you lose your authenticator device.
                </p>

                <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 space-y-2">
                  {setupData.backupCodes.map((code, index) => (
                    <div key={index} className="font-mono text-sm text-gray-900 dark:text-white">
                      {code}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(setupData.backupCodes.join('\n'))}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <Copy className="w-4 h-4" />
                    Copy
                  </button>
                  <button
                    onClick={downloadBackupCodes}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Status */}
      {isEnabled && (
        <div className="mt-4 p-4 rounded-lg bg-success-50 dark:bg-success-900/20 border border-success-200 dark:border-success-800">
          <div className="flex items-center gap-2 text-success-700 dark:text-success-400">
            <Check className="w-5 h-5" />
            <span className="text-sm font-medium">Two-factor authentication is enabled</span>
          </div>
        </div>
      )}
    </div>
  );
}
