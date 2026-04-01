import React from 'react';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

const notifications: NotificationItem[] = [
  {
    id: 'deposits',
    title: 'New Deposits',
    description: 'Get notified when new deposits need review',
    enabled: true,
  },
  {
    id: 'withdrawals',
    title: 'New Withdrawals',
    description: 'Get notified when withdrawals need processing',
    enabled: true,
  },
  {
    id: 'kyc',
    title: 'New KYC Submissions',
    description: 'Get notified when users submit KYC',
    enabled: true,
  },
  {
    id: 'disputes',
    title: 'New Disputes',
    description: 'Get notified when disputes are opened',
    enabled: true,
  },
  {
    id: 'support',
    title: 'Support Tickets',
    description: 'Get notified for new support tickets',
    enabled: true,
  },
];

export function NotificationsList() {
  return (
    <div className="space-y-4 max-w-xl">
      {notifications.map((notification, index) => (
        <div
          key={notification.id}
          className={`flex items-center justify-between py-3 ${
            index < notifications.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''
          }`}
        >
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{notification.title}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{notification.description}</p>
          </div>
          <input
            type="checkbox"
            defaultChecked={notification.enabled}
            className="h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-brand-500"
          />
        </div>
      ))}
    </div>
  );
}
