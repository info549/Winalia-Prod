import React, { useState } from 'react';
import { Monitor, Smartphone, MapPin, Clock, LogOut, AlertTriangle } from 'lucide-react';
import { SessionCard } from './sessions/SessionCard';
import { useSessionManagement } from '@/hooks/settings/useSessionManagement';
import { ConfirmationModal } from './common/ConfirmationModal';

interface Session {
  id: string;
  device: string;
  browser: string;
  os: string;
  location: string;
  ip: string;
  lastActive: Date;
  isCurrent: boolean;
}

const mockSessions: Session[] = [
  {
    id: '1',
    device: 'MacBook Pro',
    browser: 'Chrome 120',
    os: 'macOS 14.2',
    location: 'New York, USA',
    ip: '192.168.1.100',
    lastActive: new Date(),
    isCurrent: true,
  },
  {
    id: '2',
    device: 'iPhone 15 Pro',
    browser: 'Safari 17',
    os: 'iOS 17.2',
    location: 'New York, USA',
    ip: '192.168.1.101',
    lastActive: new Date(Date.now() - 1000 * 60 * 30),
    isCurrent: false,
  },
  {
    id: '3',
    device: 'Windows PC',
    browser: 'Edge 120',
    os: 'Windows 11',
    location: 'Los Angeles, USA',
    ip: '203.0.113.45',
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    isCurrent: false,
  },
];

const formatLastActive = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
};

const getDeviceIcon = (device: string) => {
  if (device.toLowerCase().includes('iphone') || device.toLowerCase().includes('android')) {
    return Smartphone;
  }
  return Monitor;
};

export function SessionManagement() {
  const [showRevokeAllModal, setShowRevokeAllModal] = useState(false);
  const { revokeSession, revokeAllSessions, isRevoking } = useSessionManagement();

  const handleRevokeSession = async (sessionId: string) => {
    await revokeSession(sessionId);
  };

  const handleRevokeAll = async () => {
    const success = await revokeAllSessions();
    if (success) {
      setShowRevokeAllModal(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Session Settings Card */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Session Settings
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm">
                Auto Logout
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Automatically log out after inactivity
              </p>
            </div>
            <select className="h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm">
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>2 hours</option>
              <option>Never</option>
            </select>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm">
                Remember Me Duration
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                How long to stay logged in
              </p>
            </div>
            <select className="h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm">
              <option>7 days</option>
              <option>30 days</option>
              <option>90 days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Active Sessions
          </h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {mockSessions.length} active {mockSessions.length === 1 ? 'session' : 'sessions'}
          </span>
        </div>

        <div className="space-y-3">
          {mockSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onRevoke={handleRevokeSession}
              isRevoking={isRevoking}
            />
          ))}
        </div>

        {/* Revoke All Button */}
        {mockSessions.filter(s => !s.isCurrent).length > 0 && (
          <div className="mt-4">
            <button
              onClick={() => setShowRevokeAllModal(true)}
              disabled={isRevoking}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-error-200 dark:border-error-800 bg-error-50 dark:bg-error-900/20 text-error-700 dark:text-error-300 hover:bg-error-100 dark:hover:bg-error-900/30 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogOut className="w-4 h-4" />
              Revoke All Other Sessions
            </button>
          </div>
        )}
      </div>

      {/* Revoke All Confirmation Modal */}
      <ConfirmationModal
        isOpen={showRevokeAllModal}
        onClose={() => setShowRevokeAllModal(false)}
        onConfirm={handleRevokeAll}
        title="Revoke All Sessions"
        message="Are you sure you want to revoke all other sessions? You will need to log in again on all other devices."
        confirmText="Revoke All"
        variant="danger"
        isLoading={isRevoking}
      />

      {/* Security Notice */}
      <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 p-4">
        <p className="text-sm text-blue-900 dark:text-blue-300">
          <strong>Security Tip:</strong> If you see any sessions you don't recognize, revoke them immediately and change your password.
        </p>
      </div>
    </div>
  );
}
