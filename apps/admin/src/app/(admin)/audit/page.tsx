"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ShieldAlert, Loader2, RotateCcw, Download, ChevronLeft, ChevronRight, ClipboardList, UserPlus, CheckCircle, FileText, Settings, XCircle } from "lucide-react";
import { useToast } from "@/context/ToastContext";

interface AuditLog {
  id: string;
  admin: string;
  action: string;
  target: string;
  type: 'user' | 'transaction' | 'content' | 'settings' | 'kyc' | 'dispute';
  timestamp: Date;
  details?: string;
}

// Mock audit data
const generateMockAuditLogs = (): AuditLog[] => {
  const admins = ['John Admin', 'Sarah Manager', 'Mike Moderator', 'Emily Support'];
  const actions = [
    { type: 'user', action: 'Banned user', target: '@user_' },
    { type: 'user', action: 'Verified user', target: '@user_' },
    { type: 'user', action: 'Updated user role', target: '@user_' },
    { type: 'transaction', action: 'Approved deposit', target: '#DEP-' },
    { type: 'transaction', action: 'Rejected withdrawal', target: '#WTH-' },
    { type: 'transaction', action: 'Processed withdrawal', target: '#WTH-' },
    { type: 'content', action: 'Published article', target: '"Article ' },
    { type: 'content', action: 'Created announcement', target: '"Announcement ' },
    { type: 'content', action: 'Deleted post', target: '"Post ' },
    { type: 'settings', action: 'Updated settings', target: 'System configuration' },
    { type: 'settings', action: 'Changed permissions', target: 'Role permissions' },
    { type: 'kyc', action: 'Approved KYC', target: '@user_' },
    { type: 'kyc', action: 'Rejected KYC', target: '@user_' },
    { type: 'dispute', action: 'Resolved dispute', target: '#DIS-' },
    { type: 'dispute', action: 'Closed dispute', target: '#DIS-' },
  ];

  return Array.from({ length: 100 }, (_, i) => {
    const actionData = actions[Math.floor(Math.random() * actions.length)];
    const randomId = Math.floor(1000 + Math.random() * 9000);
    return {
      id: `audit_${i}`,
      admin: admins[Math.floor(Math.random() * admins.length)],
      action: actionData.action,
      target: actionData.target + randomId + (actionData.target.includes('"') ? '"' : ''),
      type: actionData.type as AuditLog['type'],
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      details: `Additional details for ${actionData.action}`,
    };
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'user':
    case 'kyc':
      return UserPlus;
    case 'transaction':
      return CheckCircle;
    case 'content':
      return FileText;
    case 'settings':
      return Settings;
    case 'dispute':
      return XCircle;
    default:
      return ClipboardList;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'user':
    case 'kyc':
      return 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400';
    case 'transaction':
      return 'bg-success-100 dark:bg-success-500/20 text-success-600 dark:text-success-400';
    case 'content':
      return 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400';
    case 'settings':
      return 'bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400';
    case 'dispute':
      return 'bg-error-100 dark:bg-error-500/20 text-error-600 dark:text-error-400';
    default:
      return 'bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400';
  }
};

const formatDateTime = (date: Date) => {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function AdminAuditPage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const isAdmin = user?.role === "admin" || user?.role === "management";

  const [logs] = useState<AuditLog[]>(generateMockAuditLogs());
  const [actionFilter, setActionFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 20;

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <ShieldAlert className="w-16 h-16 text-error-400 mb-4" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Access Restricted</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">The audit log is only accessible to admin and management roles.</p>
      </div>
    );
  }

  // Filter logs
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      if (typeFilter !== 'all' && log.type !== typeFilter) return false;
      if (userFilter !== 'all' && log.admin !== userFilter) return false;
      if (dateFrom && new Date(log.timestamp) < new Date(dateFrom)) return false;
      if (dateTo && new Date(log.timestamp) > new Date(dateTo + 'T23:59:59')) return false;
      return true;
    });
  }, [logs, typeFilter, userFilter, dateFrom, dateTo]);

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const paginatedLogs = filteredLogs.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  // Get unique admins and types for filters
  const uniqueAdmins = useMemo(() => Array.from(new Set(logs.map(l => l.admin))), [logs]);
  const uniqueTypes = useMemo(() => Array.from(new Set(logs.map(l => l.type))), [logs]);

  const resetFilters = () => {
    setActionFilter('all');
    setUserFilter('all');
    setTypeFilter('all');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  const exportCsv = () => {
    const headers = ['Timestamp', 'Admin', 'Action', 'Target', 'Type'];
    const rows = filteredLogs.map(log => [
      formatDateTime(log.timestamp),
      log.admin,
      log.action,
      log.target,
      log.type,
    ]);
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin-audit-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    addToast({ type: 'success', title: 'Export successful', message: 'Audit log exported as CSV' });
  };

  const hasFilters = typeFilter !== 'all' || userFilter !== 'all' || dateFrom !== '' || dateTo !== '';

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-brand-500" />
            Admin Audit Log
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Complete history of all admin actions across the platform.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            <span className="font-medium text-gray-900 dark:text-white text-lg">{filteredLogs.length}</span> entries
          </span>
          <button 
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-0 z-20 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-sm -mx-4 px-4 py-3 mb-4 border-b border-gray-200 dark:border-gray-800 sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
          <select 
            value={typeFilter} 
            onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
          >
            <option value="all">All Types</option>
            {uniqueTypes.map((type) => (
              <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
            ))}
          </select>
          
          <select 
            value={userFilter} 
            onChange={(e) => { setUserFilter(e.target.value); setPage(1); }}
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
          >
            <option value="all">All Admins</option>
            {uniqueAdmins.map((admin) => (
              <option key={admin} value={admin}>{admin}</option>
            ))}
          </select>
          
          <div className="flex items-center gap-2">
            <input 
              type="date" 
              value={dateFrom} 
              onChange={(e) => { setDateFrom(e.target.value); setPage(1); }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" 
              title="From" 
            />
            <span className="text-xs text-gray-400">–</span>
            <input 
              type="date" 
              value={dateTo} 
              onChange={(e) => { setDateTo(e.target.value); setPage(1); }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white" 
              title="To" 
            />
          </div>
          
          {hasFilters && (
            <button 
              onClick={resetFilters}
              className="h-10 inline-flex items-center gap-1.5 px-3 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {paginatedLogs.map((log) => {
            const Icon = getActivityIcon(log.type);
            const colorClass = getActivityColor(log.type);
            
            return (
              <div key={log.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-gray-900 dark:text-white">
                        <span className="font-semibold">{log.admin}</span>
                        {' '}
                        <span className="text-gray-600 dark:text-gray-400">{log.action}</span>
                        {' '}
                        <span className="font-medium text-brand-600 dark:text-brand-400">{log.target}</span>
                      </p>
                      <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {formatDateTime(log.timestamp)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {log.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-5">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Page {page} of {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setPage(Math.max(1, page - 1))} 
              disabled={page === 1}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors" 
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setPage(Math.min(totalPages, page + 1))} 
              disabled={page === totalPages}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors" 
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}