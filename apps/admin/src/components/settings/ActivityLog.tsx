import React, { useState } from 'react';
import { Search, Filter, Download, UserPlus, UserX, CheckCircle, XCircle, FileText, Settings as SettingsIcon } from 'lucide-react';

interface ActivityItem {
  id: string;
  action: string;
  description: string;
  timestamp: Date;
  type: 'user' | 'transaction' | 'content' | 'settings';
  status: 'success' | 'warning' | 'error';
}

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    action: 'User Banned',
    description: 'Banned user @john_doe for violating terms',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    type: 'user',
    status: 'warning',
  },
  {
    id: '2',
    action: 'Deposit Approved',
    description: 'Approved deposit #12345 for $500.00',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    type: 'transaction',
    status: 'success',
  },
  {
    id: '3',
    action: 'Article Published',
    description: 'Published blog article "Getting Started with Winalia"',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    type: 'content',
    status: 'success',
  },
  {
    id: '4',
    action: 'Settings Updated',
    description: 'Updated notification preferences',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    type: 'settings',
    status: 'success',
  },
  {
    id: '5',
    action: 'Withdrawal Rejected',
    description: 'Rejected withdrawal #67890 - insufficient verification',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    type: 'transaction',
    status: 'error',
  },
];

const getActionIcon = (type: string) => {
  switch (type) {
    case 'user':
      return UserPlus;
    case 'transaction':
      return CheckCircle;
    case 'content':
      return FileText;
    case 'settings':
      return SettingsIcon;
    default:
      return FileText;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'success':
      return 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400';
    case 'warning':
      return 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400';
    case 'error':
      return 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400';
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400';
  }
};

const formatTimestamp = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
};

export function ActivityLog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredActivities = mockActivities.filter((activity) => {
    const matchesSearch = activity.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || activity.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="h-10 px-4 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 text-sm"
          >
            <option value="all">All Types</option>
            <option value="user">User Actions</option>
            <option value="transaction">Transactions</option>
            <option value="content">Content</option>
            <option value="settings">Settings</option>
          </select>
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="space-y-3">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 mx-auto text-gray-400 mb-3" />
            <p className="text-gray-500 dark:text-gray-400">No activities found</p>
          </div>
        ) : (
          filteredActivities.map((activity) => {
            const Icon = getActionIcon(activity.type);
            return (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-md transition-shadow"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getStatusColor(activity.status)}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        {activity.action}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                        {activity.description}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      {formatTimestamp(activity.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination Info */}
      {filteredActivities.length > 0 && (
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredActivities.length} of {mockActivities.length} activities
        </div>
      )}
    </div>
  );
}
