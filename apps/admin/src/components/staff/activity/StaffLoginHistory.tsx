"use client";

import React, { useState } from 'react';
import { LogIn, MapPin, Monitor, AlertTriangle, Calendar, Download } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface LoginRecord {
  id: string;
  staffId: string;
  staffName: string;
  timestamp: string;
  ipAddress: string;
  device: string;
  browser: string;
  location?: string;
  success: boolean;
  sessionDuration?: number;
}

interface StaffLoginHistoryProps {
  records?: LoginRecord[];
  showFilters?: boolean;
}

export default function StaffLoginHistory({ 
  records = [], 
  showFilters = true 
}: StaffLoginHistoryProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('7d');

  const mockRecords: LoginRecord[] = records.length > 0 ? records : [
    {
      id: '1',
      staffId: 'staff_1',
      staffName: 'John Admin',
      timestamp: new Date().toISOString(),
      ipAddress: '192.168.1.100',
      device: 'Desktop',
      browser: 'Chrome 120',
      location: 'New York, US',
      success: true,
      sessionDuration: 45,
    },
    {
      id: '2',
      staffId: 'staff_2',
      staffName: 'Sarah Manager',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      ipAddress: '192.168.1.101',
      device: 'Mobile',
      browser: 'Safari 17',
      location: 'London, UK',
      success: true,
      sessionDuration: 30,
    },
    {
      id: '3',
      staffId: 'staff_3',
      staffName: 'Mike Johnson',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      ipAddress: '192.168.1.102',
      device: 'Desktop',
      browser: 'Firefox 121',
      location: 'Toronto, CA',
      success: false,
    },
  ];

  const filteredRecords = statusFilter === 'all' 
    ? mockRecords 
    : mockRecords.filter(r => statusFilter === 'success' ? r.success : !r.success);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Login History
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track staff login activity and security
          </p>
        </div>
        <div className="flex items-center gap-2">
          {showFilters && (
            <>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
              >
                <option value="all">All Logins</option>
                <option value="success">Successful</option>
                <option value="failed">Failed</option>
              </select>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
            </>
          )}
          <button
            className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Export history"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredRecords.map((record) => (
          <div
            key={record.id}
            className={`rounded-xl border p-4 transition-all duration-200 hover:shadow-md ${
              record.success
                ? 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50'
                : 'border-error-200 dark:border-error-800 bg-error-50 dark:bg-error-900/20'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  record.success
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                    : 'bg-error-100 dark:bg-error-900/30 text-error-600 dark:text-error-400'
                }`}>
                  {record.success ? (
                    <LogIn className="w-5 h-5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {record.staffName}
                    </p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      record.success
                        ? 'bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-300'
                        : 'bg-error-100 dark:bg-error-900/30 text-error-700 dark:text-error-300'
                    }`}>
                      {record.success ? 'Success' : 'Failed'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDateTime(record.timestamp)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5" />
                      <span>{record.device} • {record.browser}</span>
                    </div>
                    {record.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{record.location}</span>
                      </div>
                    )}
                    {record.sessionDuration && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-gray-500">Session: {record.sessionDuration}m</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    IP: {record.ipAddress}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No login records found</p>
        </div>
      )}
    </div>
  );
}
