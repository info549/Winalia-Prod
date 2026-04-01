import React, { useState } from 'react';
import { LogIn, LogOut, DollarSign, Gamepad2, Gift, Settings, Ban, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface Activity {
  id: string;
  type: 'account' | 'financial' | 'gaming' | 'social' | 'admin';
  action: string;
  description: string;
  timestamp: string;
  metadata?: any;
}

interface ActivityTimelineProps {
  userId: string;
}

const activityIcons = {
  account: LogIn,
  financial: DollarSign,
  gaming: Gamepad2,
  social: Gift,
  admin: Ban,
};

const activityColors = {
  account: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400',
  financial: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400',
  gaming: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400',
  social: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400',
  admin: 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400',
};

// Mock activity data
const generateMockActivities = (): Activity[] => [
  {
    id: '1',
    type: 'account',
    action: 'Login',
    description: 'User logged in from IP 192.168.1.100',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: '2',
    type: 'financial',
    action: 'Deposit',
    description: 'Deposited $100.00 via Credit Card',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: '3',
    type: 'gaming',
    action: 'Match Completed',
    description: 'Won match #12345 - CS:GO',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: '4',
    type: 'social',
    action: 'Tip Sent',
    description: 'Sent 5.00 W-Coins tip to @player123',
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: '5',
    type: 'account',
    action: 'Settings Changed',
    description: 'Updated notification preferences',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: '6',
    type: 'financial',
    action: 'Withdrawal',
    description: 'Withdrew $50.00 to PayPal',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
  {
    id: '7',
    type: 'gaming',
    action: 'Match Started',
    description: 'Joined match #12344 - Dota 2',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
  {
    id: '8',
    type: 'admin',
    action: 'Warning Issued',
    description: 'Received warning for inappropriate behavior',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: '9',
    type: 'account',
    action: 'Logout',
    description: 'User logged out',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: '10',
    type: 'financial',
    action: 'Purchase',
    description: 'Purchased Gaming Mouse X1 for $49.99',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
];

export function ActivityTimeline({ userId }: ActivityTimelineProps) {
  const [filter, setFilter] = useState<'all' | Activity['type']>('all');
  const activities = generateMockActivities();

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(a => a.type === filter);

  const getRelativeTime = (timestamp: string) => {
    const now = Date.now();
    const time = new Date(timestamp).getTime();
    const diff = now - time;
    
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="space-y-4">
      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            filter === 'all'
              ? 'bg-brand-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          All Activity
        </button>
        <button
          onClick={() => setFilter('account')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            filter === 'account'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          Account
        </button>
        <button
          onClick={() => setFilter('financial')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            filter === 'financial'
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          Financial
        </button>
        <button
          onClick={() => setFilter('gaming')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            filter === 'gaming'
              ? 'bg-orange-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          Gaming
        </button>
        <button
          onClick={() => setFilter('social')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            filter === 'social'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          Social
        </button>
        <button
          onClick={() => setFilter('admin')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            filter === 'admin'
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          Admin
        </button>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800" />

        {/* Activities */}
        <div className="space-y-4">
          {filteredActivities.map((activity, index) => {
            const Icon = activityIcons[activity.type];
            const colorClass = activityColors[activity.type];

            return (
              <div key={activity.id} className="relative pl-14">
                {/* Icon */}
                <div className={`absolute left-0 w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{activity.action}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{activity.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      <Clock className="w-3 h-3" />
                      <span>{getRelativeTime(activity.timestamp)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDateTime(activity.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No activities found</p>
        </div>
      )}
    </div>
  );
}
