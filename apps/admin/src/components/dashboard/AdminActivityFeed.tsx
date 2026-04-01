import React from 'react';
import Link from 'next/link';
import { UserPlus, UserX, CheckCircle, XCircle, FileText, Settings } from 'lucide-react';

interface Activity {
  id: string;
  admin: string;
  action: string;
  target: string;
  timestamp: Date;
  type: 'user' | 'transaction' | 'content' | 'settings';
}

const mockActivities: Activity[] = [
  {
    id: '1',
    admin: 'John Admin',
    action: 'Approved deposit',
    target: '#12345 ($500)',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    type: 'transaction',
  },
  {
    id: '2',
    admin: 'Sarah Manager',
    action: 'Banned user',
    target: '@john_doe',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    type: 'user',
  },
  {
    id: '3',
    admin: 'Mike Moderator',
    action: 'Published article',
    target: '"Getting Started Guide"',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    type: 'content',
  },
  {
    id: '4',
    admin: 'John Admin',
    action: 'Rejected withdrawal',
    target: '#67890 ($1,000)',
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    type: 'transaction',
  },
  {
    id: '5',
    admin: 'Sarah Manager',
    action: 'Updated settings',
    target: 'Notification preferences',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    type: 'settings',
  },
  {
    id: '6',
    admin: 'Emily Support',
    action: 'Resolved dispute',
    target: '#DIS-4521',
    timestamp: new Date(Date.now() - 1000 * 60 * 75),
    type: 'user',
  },
  {
    id: '7',
    admin: 'Mike Moderator',
    action: 'Approved KYC',
    target: '@crypto_trader',
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
    type: 'user',
  },
  {
    id: '8',
    admin: 'John Admin',
    action: 'Processed withdrawal',
    target: '#78901 ($2,500)',
    timestamp: new Date(Date.now() - 1000 * 60 * 105),
    type: 'transaction',
  },
  {
    id: '9',
    admin: 'Sarah Manager',
    action: 'Created announcement',
    target: '"Maintenance Schedule"',
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    type: 'content',
  },
  {
    id: '10',
    admin: 'Emily Support',
    action: 'Closed ticket',
    target: '#TKT-8834',
    timestamp: new Date(Date.now() - 1000 * 60 * 135),
    type: 'user',
  },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'user':
      return UserPlus;
    case 'transaction':
      return CheckCircle;
    case 'content':
      return FileText;
    case 'settings':
      return Settings;
    default:
      return FileText;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'user':
      return 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400';
    case 'transaction':
      return 'bg-success-100 text-success-600 dark:bg-success-500/20 dark:text-success-400';
    case 'content':
      return 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400';
    case 'settings':
      return 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400';
    default:
      return 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400';
  }
};

const formatTimestamp = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return date.toLocaleDateString();
};

export function AdminActivityFeed() {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Admin Activity</h3>
        <Link href="/audit" className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium">
          View All
        </Link>
      </div>

      <div className="space-y-3">
        {mockActivities.slice(0, 10).map((activity) => {
          const Icon = getActivityIcon(activity.type);
          const colorClass = getActivityColor(activity.type);

          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className="font-semibold">{activity.admin}</span>
                  {' '}
                  <span className="text-gray-600 dark:text-gray-400">{activity.action}</span>
                  {' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {formatTimestamp(activity.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
