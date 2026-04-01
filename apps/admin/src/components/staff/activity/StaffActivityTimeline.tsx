"use client";

import React, { useState } from 'react';
import { 
  LogIn, LogOut, UserCog, Shield, FileText, Settings, 
  Clock, Filter, Download, ChevronDown 
} from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface ActivityItem {
  id: string;
  staffId: string;
  staffName: string;
  action: string;
  category: 'login' | 'logout' | 'role_change' | 'permission' | 'content' | 'settings';
  details?: string;
  timestamp: string;
  success: boolean;
}

interface StaffActivityTimelineProps {
  activities?: ActivityItem[];
  showFilters?: boolean;
}

const categoryIcons = {
  login: LogIn,
  logout: LogOut,
  role_change: UserCog,
  permission: Shield,
  content: FileText,
  settings: Settings,
};

const categoryColors = {
  login: 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30',
  logout: 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800',
  role_change: 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30',
  permission: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
  content: 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30',
  settings: 'text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/30',
};

export default function StaffActivityTimeline({ 
  activities = [], 
  showFilters = true 
}: StaffActivityTimelineProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const mockActivities: ActivityItem[] = activities.length > 0 ? activities : [
    {
      id: '1',
      staffId: 'staff_1',
      staffName: 'John Admin',
      action: 'Logged in',
      category: 'login',
      timestamp: new Date().toISOString(),
      success: true,
    },
    {
      id: '2',
      staffId: 'staff_2',
      staffName: 'Sarah Manager',
      action: 'Changed role for Mike Johnson',
      category: 'role_change',
      details: 'Changed from Moderator to Admin',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      success: true,
    },
    {
      id: '3',
      staffId: 'staff_3',
      staffName: 'Emma Journalist',
      action: 'Published article',
      category: 'content',
      details: 'Article: "New Gaming Tournament Announced"',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      success: true,
    },
  ];

  const filteredActivities = categoryFilter === 'all' 
    ? mockActivities 
    : mockActivities.filter(a => a.category === categoryFilter);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Activity Timeline
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Recent staff actions and events
          </p>
        </div>
        <div className="flex items-center gap-2">
          {showFilters && (
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
            >
              <option value="all">All Activities</option>
              <option value="login">Logins</option>
              <option value="logout">Logouts</option>
              <option value="role_change">Role Changes</option>
              <option value="permission">Permissions</option>
              <option value="content">Content</option>
              <option value="settings">Settings</option>
            </select>
          )}
          <button
            className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Export timeline"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredActivities.map((activity, index) => {
          const Icon = categoryIcons[activity.category];
          const isExpanded = expandedItems.has(activity.id);
          const hasDetails = !!activity.details;

          return (
            <div
              key={activity.id}
              className="relative pl-8 pb-4 border-l-2 border-gray-200 dark:border-gray-800 last:border-0"
            >
              {/* Icon */}
              <div className={`absolute left-0 -translate-x-1/2 w-8 h-8 rounded-full ${categoryColors[activity.category]} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>

              {/* Content */}
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {activity.staffName}
                      </p>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {activity.action}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>{formatDateTime(activity.timestamp)}</span>
                    </div>
                  </div>
                  {hasDetails && (
                    <button
                      onClick={() => toggleExpand(activity.id)}
                      className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasDetails && isExpanded && (
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {activity.details}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No activities found</p>
        </div>
      )}
    </div>
  );
}
