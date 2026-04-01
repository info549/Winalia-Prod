"use client";

import React from 'react';
import {
  FilePlus, FileEdit, Trash2, Copy, ArrowRightLeft, Globe, GlobeLock,
  Archive, CalendarClock, CalendarX2, CalendarCheck2, Star, Pin,
  Edit3, Unlock, User, Clock,
} from 'lucide-react';
import type { BlogAuditLog, BlogAuditAction } from '@/types';

const ACTION_CONFIG: Record<BlogAuditAction, { icon: typeof FilePlus; color: string; label: string }> = {
  article_created:    { icon: FilePlus,        color: 'text-success-500 bg-success-50 dark:bg-success-500/10',   label: 'Created' },
  article_updated:    { icon: FileEdit,        color: 'text-brand-500 bg-brand-50 dark:bg-brand-500/10',         label: 'Updated' },
  article_deleted:    { icon: Trash2,          color: 'text-error-500 bg-error-50 dark:bg-error-500/10',         label: 'Deleted' },
  article_duplicated: { icon: Copy,            color: 'text-blue-light-500 bg-blue-light-50 dark:bg-blue-light-500/10', label: 'Duplicated' },
  status_change:      { icon: ArrowRightLeft,  color: 'text-warning-500 bg-warning-50 dark:bg-warning-500/10',   label: 'Status Change' },
  published:          { icon: Globe,           color: 'text-success-600 bg-success-50 dark:bg-success-500/10',   label: 'Published' },
  unpublished:        { icon: GlobeLock,       color: 'text-orange-500 bg-orange-50 dark:bg-orange-500/10',      label: 'Unpublished' },
  archived:           { icon: Archive,         color: 'text-blue-light-500 bg-blue-light-50 dark:bg-blue-light-500/10', label: 'Archived' },
  scheduled:          { icon: CalendarClock,   color: 'text-brand-600 bg-brand-50 dark:bg-brand-500/10',         label: 'Scheduled' },
  schedule_cancelled: { icon: CalendarX2,      color: 'text-error-500 bg-error-50 dark:bg-error-500/10',         label: 'Schedule Cancelled' },
  schedule_changed:   { icon: CalendarCheck2,  color: 'text-brand-500 bg-brand-50 dark:bg-brand-500/10',         label: 'Rescheduled' },
  featured_toggled:   { icon: Star,            color: 'text-warning-500 bg-warning-50 dark:bg-warning-500/10',   label: 'Featured Toggle' },
  pinned_toggled:     { icon: Pin,             color: 'text-brand-500 bg-brand-50 dark:bg-brand-500/10',         label: 'Pin Toggle' },
  inline_edit:        { icon: Edit3,           color: 'text-gray-500 bg-gray-100 dark:bg-gray-500/10',           label: 'Inline Edit' },
  unlocked:           { icon: Unlock,          color: 'text-success-500 bg-success-50 dark:bg-success-500/10',   label: 'Unlocked' },
};

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

interface AuditLogListProps {
  logs: BlogAuditLog[];
  /** Show article title column (for global view). */
  showArticle?: boolean;
  /** Article title lookup map (articleId → title). */
  articleTitles?: Record<string, string>;
}

export default function AuditLogList({ logs, showArticle = false, articleTitles = {} }: AuditLogListProps) {
  if (logs.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-gray-400 dark:text-gray-500">
        No audit log entries found.
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100 dark:divide-gray-800">
      {logs.map((entry) => {
        const cfg = ACTION_CONFIG[entry.action] ?? ACTION_CONFIG.status_change;
        const Icon = cfg.icon;

        return (
          <div key={entry.id} className="flex gap-3 py-3 px-1">
            {/* Icon */}
            <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${cfg.color}`}>
              <Icon className="w-4 h-4" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-gray-900 dark:text-white">{cfg.label}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-medium">
                  {entry.role}
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">{entry.details}</p>
              <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-400 dark:text-gray-500">
                <span className="inline-flex items-center gap-1"><User className="w-3 h-3" />{entry.actorName}</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{formatTime(entry.createdAt)}</span>
                {entry.ip && <span className="font-mono">{entry.ip}</span>}
                {showArticle && articleTitles[entry.articleId] && (
                  <span className="truncate max-w-[180px]" title={articleTitles[entry.articleId]}>
                    {articleTitles[entry.articleId]}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { ACTION_CONFIG };
