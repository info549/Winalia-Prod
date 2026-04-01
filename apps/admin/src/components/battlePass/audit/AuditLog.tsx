'use client';

import React, { useState } from 'react';
import { Search, Filter, Calendar, User, FileText } from 'lucide-react';
import { mockData } from '@/lib/battlePass/mockData';
import type { AuditLogEntry } from '@/types/battlePass';

export function AuditLog() {
  const [auditLogs] = useState<AuditLogEntry[]>(mockData.auditLog);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = searchQuery === '' || 
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.adminName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entityId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || log.entityType === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActionColor = (action: string) => {
    if (action.includes('Created') || action.includes('Added')) {
      return 'text-success-600 dark:text-success-400 bg-success-100 dark:bg-success-900/30';
    }
    if (action.includes('Deleted') || action.includes('Removed')) {
      return 'text-error-600 dark:text-error-400 bg-error-100 dark:bg-error-900/30';
    }
    if (action.includes('Updated') || action.includes('Adjusted')) {
      return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30';
    }
    return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800';
  };

  const getEntityIcon = (entityType: string) => {
    switch (entityType) {
      case 'season':
        return '🏆';
      case 'tier':
        return '📊';
      case 'reward':
        return '🎁';
      case 'user-progress':
        return '👤';
      default:
        return '📝';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-text-color">Audit Log</h3>
        <p className="text-sm text-text-color-secondary mt-1">
          Track all administrative actions and changes
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-color-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search actions, admins, or entity IDs..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
            />
          </div>
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-border-color bg-surface text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
        >
          <option value="all">All Types</option>
          <option value="season">Seasons</option>
          <option value="tier">Tiers</option>
          <option value="reward">Rewards</option>
          <option value="user-progress">User Progress</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-border-color bg-surface p-4">
          <p className="text-xs text-text-color-muted mb-1">Total Actions</p>
          <p className="text-2xl font-bold text-text-color">{auditLogs.length}</p>
        </div>
        <div className="rounded-xl border border-border-color bg-surface p-4">
          <p className="text-xs text-text-color-muted mb-1">Today</p>
          <p className="text-2xl font-bold text-text-color">
            {auditLogs.filter(log => {
              const logDate = new Date(log.timestamp);
              const today = new Date();
              return logDate.toDateString() === today.toDateString();
            }).length}
          </p>
        </div>
        <div className="rounded-xl border border-border-color bg-surface p-4">
          <p className="text-xs text-text-color-muted mb-1">This Week</p>
          <p className="text-2xl font-bold text-text-color">
            {auditLogs.filter(log => {
              const logDate = new Date(log.timestamp);
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              return logDate >= weekAgo;
            }).length}
          </p>
        </div>
        <div className="rounded-xl border border-border-color bg-surface p-4">
          <p className="text-xs text-text-color-muted mb-1">Admins</p>
          <p className="text-2xl font-bold text-text-color">
            {new Set(auditLogs.map(log => log.adminId)).size}
          </p>
        </div>
      </div>

      {/* Audit Log List */}
      <div className="rounded-xl border border-border-color bg-surface overflow-hidden">
        {filteredLogs.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-text-color-muted mx-auto mb-3" />
            <p className="text-text-color-secondary">No audit logs found</p>
          </div>
        ) : (
          <div className="divide-y divide-border-color">
            {filteredLogs.slice(0, 100).map((log) => (
              <div
                key={log.id}
                className="p-4 hover:bg-surface-alt transition-colors"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-lg bg-surface-alt flex items-center justify-center text-xl flex-shrink-0">
                    {getEntityIcon(log.entityType)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${getActionColor(log.action)}`}>
                            {log.action}
                          </span>
                          <span className="text-xs text-text-color-muted">
                            {log.entityType}
                          </span>
                        </div>
                        <p className="text-sm text-text-color">
                          <span className="font-medium">{log.adminName}</span>
                          {' performed action on '}
                          <span className="font-mono text-xs bg-surface-alt px-1.5 py-0.5 rounded">
                            {log.entityId}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-text-color-muted flex-shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(log.timestamp)}
                      </div>
                    </div>

                    {/* Changes */}
                    {log.changes && Object.keys(log.changes).length > 0 && (
                      <details className="mt-2">
                        <summary className="text-xs text-text-color-secondary cursor-pointer hover:text-text-color">
                          View changes
                        </summary>
                        <div className="mt-2 p-3 rounded-lg bg-surface-alt">
                          <pre className="text-xs text-text-color font-mono overflow-x-auto">
                            {JSON.stringify(log.changes, null, 2)}
                          </pre>
                        </div>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredLogs.length > 100 && (
          <div className="px-4 py-3 bg-surface-alt border-t border-border-color text-center">
            <p className="text-sm text-text-color-secondary">
              Showing 100 of {filteredLogs.length} entries
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
