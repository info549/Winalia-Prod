import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  inAppEnabled: boolean;
}

interface NotificationCategoryProps {
  title: string;
  icon: React.ReactNode;
  notifications: NotificationItem[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleEmail: (id: string) => void;
  onToggleInApp: (id: string) => void;
  onSelectAll: (type: 'email' | 'inApp', value: boolean) => void;
}

export function NotificationCategory({
  title,
  icon,
  notifications,
  isExpanded,
  onToggleExpand,
  onToggleEmail,
  onToggleInApp,
  onSelectAll,
}: NotificationCategoryProps) {
  const allEmailEnabled = notifications.every(n => n.emailEnabled);
  const allInAppEnabled = notifications.every(n => n.inAppEnabled);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
      {/* Header */}
      <button
        onClick={onToggleExpand}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
            {icon}
          </div>
          <div className="text-left">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {notifications.length} notification{notifications.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="border-t border-gray-200 dark:border-gray-800">
          {/* Quick Actions */}
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Quick Actions:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectAll('email', !allEmailEnabled)}
                className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {allEmailEnabled ? 'Disable' : 'Enable'} All Email
              </button>
              <button
                onClick={() => onSelectAll('inApp', !allInAppEnabled)}
                className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {allInAppEnabled ? 'Disable' : 'Enable'} All In-App
              </button>
            </div>
          </div>

          {/* Notification Items */}
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {notifications.map((notification) => (
              <div key={notification.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {notification.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {notification.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* Email Toggle */}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notification.emailEnabled}
                        onChange={() => onToggleEmail(notification.id)}
                        className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500 focus:ring-offset-0"
                      />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Email</span>
                    </label>
                    {/* In-App Toggle */}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notification.inAppEnabled}
                        onChange={() => onToggleInApp(notification.id)}
                        className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500 focus:ring-offset-0"
                      />
                      <span className="text-xs text-gray-600 dark:text-gray-400">In-App</span>
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
