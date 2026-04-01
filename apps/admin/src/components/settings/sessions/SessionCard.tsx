import React from 'react';
import { Monitor, Smartphone, MapPin, Clock, LogOut } from 'lucide-react';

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

interface SessionCardProps {
  session: Session;
  onRevoke: (sessionId: string) => void;
  isRevoking?: boolean;
}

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

export function SessionCard({ session, onRevoke, isRevoking = false }: SessionCardProps) {
  const DeviceIcon = getDeviceIcon(session.device);

  return (
    <div className={`rounded-xl border ${
      session.isCurrent
        ? 'border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/10'
        : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'
    } p-4 hover:shadow-md transition-all`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          {/* Device Icon */}
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
            session.isCurrent
              ? 'bg-brand-100 dark:bg-brand-500/20'
              : 'bg-gray-100 dark:bg-gray-800'
          }`}>
            <DeviceIcon className={`w-5 h-5 ${
              session.isCurrent
                ? 'text-brand-600 dark:text-brand-400'
                : 'text-gray-600 dark:text-gray-400'
            }`} />
          </div>

          {/* Session Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                {session.device}
              </h4>
              {session.isCurrent && (
                <span className="inline-flex px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-xs font-medium">
                  Current
                </span>
              )}
            </div>
            
            <div className="space-y-1">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {session.browser} • {session.os}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {session.location}
                </span>
                <span>{session.ip}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatLastActive(session.lastActive)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Revoke Button */}
        {!session.isCurrent && (
          <button
            onClick={() => onRevoke(session.id)}
            disabled={isRevoking}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-error-200 dark:border-error-800 bg-error-50 dark:bg-error-900/20 text-error-700 dark:text-error-300 hover:bg-error-100 dark:hover:bg-error-900/30 transition-colors text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            title="Revoke this session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Revoke</span>
          </button>
        )}
      </div>
    </div>
  );
}
