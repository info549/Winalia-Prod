import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { mockBlogAuditLogs } from '@/data/mockData';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { BlogAuditLog, BlogAuditAction } from '@/types';

// ── Reducer ──────────────────────────────────────────────────────────

export type AuditLogAction =
  | { type: 'APPEND'; entry: BlogAuditLog }
  | { type: 'APPEND_MANY'; entries: BlogAuditLog[] };

function auditLogReducer(state: BlogAuditLog[], action: AuditLogAction): BlogAuditLog[] {
  switch (action.type) {
    case 'APPEND':
      return [...state, action.entry];
    case 'APPEND_MANY':
      return [...state, ...action.entries];
    default:
      return state;
  }
}

// ── Hook options ─────────────────────────────────────────────────────

interface UseBlogAuditLogsOptions {
  /** Filter to a specific article. Omit for global view. */
  articleId?: string;
  actionFilter?: string;
  userFilter?: string;
  dateFrom?: string;
  dateTo?: string;
}

const PAGE_SIZE = 20;

// ── Hook ─────────────────────────────────────────────────────────────

export function useBlogAuditLogs(options: UseBlogAuditLogsOptions = {}) {
  const {
    articleId,
    actionFilter = FILTER_ALL,
    userFilter = FILTER_ALL,
    dateFrom = '',
    dateTo = '',
  } = options;

  const [logs, dispatchLogs] = useReducer(auditLogReducer, mockBlogAuditLogs);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const refetch = useCallback(async () => {
    setLoading(true);
    await simulateApi({ delay: apiDefaults.mockDelay });
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Filtered + sorted (newest first)
  const filteredLogs = useMemo(() => {
    return logs
      .filter((l) => {
        if (articleId && l.articleId !== articleId) return false;
        if (actionFilter !== FILTER_ALL && l.action !== actionFilter) return false;
        if (userFilter !== FILTER_ALL && l.actorId !== userFilter) return false;
        if (dateFrom && l.createdAt < dateFrom) return false;
        if (dateTo && l.createdAt > `${dateTo}T23:59:59Z`) return false;
        return true;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [logs, articleId, actionFilter, userFilter, dateFrom, dateTo]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const paginatedLogs = useMemo(
    () => filteredLogs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredLogs, page],
  );

  useEffect(() => { setPage(1); }, [articleId, actionFilter, userFilter, dateFrom, dateTo]);

  // Unique actors for filter dropdown
  const actorOptions = useMemo(() => {
    const map = new Map<string, string>();
    logs.forEach((l) => map.set(l.actorId, l.actorName));
    return Array.from(map, ([value, label]) => ({ value, label }));
  }, [logs]);

  // All distinct actions for filter dropdown
  const actionOptions: { value: BlogAuditAction; label: string }[] = useMemo(() => {
    const set = new Set<BlogAuditAction>();
    logs.forEach((l) => set.add(l.action));
    return Array.from(set).sort().map((a) => ({ value: a, label: formatActionLabel(a) }));
  }, [logs]);

  // CSV export (mock — generates and downloads a blob)
  const exportCsv = useCallback(() => {
    const header = 'ID,Article ID,Action,Actor,Role,IP,Details,Timestamp';
    const rows = filteredLogs.map((l) =>
      [l.id, l.articleId, l.action, l.actorName, l.role, l.ip ?? '', `"${l.details.replace(/"/g, '""')}"`, l.createdAt].join(','),
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `blog-audit-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredLogs]);

  return {
    logs: filteredLogs,
    paginatedLogs,
    dispatchLogs,
    loading,
    page,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE,
    actorOptions,
    actionOptions,
    exportCsv,
    refetch,
  };
}

// ── Helpers ──────────────────────────────────────────────────────────

export function formatActionLabel(action: BlogAuditAction): string {
  const map: Record<BlogAuditAction, string> = {
    article_created: 'Created',
    article_updated: 'Updated',
    article_deleted: 'Deleted',
    article_duplicated: 'Duplicated',
    status_change: 'Status Change',
    published: 'Published',
    unpublished: 'Unpublished',
    archived: 'Archived',
    scheduled: 'Scheduled',
    schedule_cancelled: 'Schedule Cancelled',
    schedule_changed: 'Schedule Changed',
    featured_toggled: 'Featured Toggled',
    pinned_toggled: 'Pinned Toggled',
    inline_edit: 'Inline Edit',
    unlocked: 'Unlocked',
  };
  return map[action] ?? action;
}

/** Create a new audit log entry. */
export function createAuditEntry(
  articleId: string,
  action: BlogAuditAction,
  actorId: string,
  actorName: string,
  role: string,
  details: string,
): BlogAuditLog {
  return {
    id: `audit_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    articleId,
    action,
    actorId,
    actorName,
    role,
    details,
    createdAt: new Date().toISOString(),
  };
}