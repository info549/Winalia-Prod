"use client";

import React, { useMemo, useState } from 'react';
import {
  CalendarClock, Clock, CalendarX2, CalendarCheck2,
  FolderOpen, User, ChevronDown, ChevronUp,
} from 'lucide-react';
import StatusPill from './StatusPill';
import type { BlogArticleSummary } from '@/types';

interface ScheduleQueueWorkflow {
  reschedulePublish: (id: string, newScheduledAt: string) => Promise<boolean>;
  cancelSchedule: (id: string) => Promise<boolean>;
  isSubmitting: boolean;
}

interface ScheduleQueueProps {
  articles: BlogArticleSummary[];
  workflow: ScheduleQueueWorkflow;
  isAdmin: boolean;
}

const catLabels: Record<string, string> = {
  news: 'News', guide: 'Guide', update: 'Platform Update', esports: 'Esports', community: 'Community',
};

export default function ScheduleQueue({ articles, workflow, isAdmin }: ScheduleQueueProps) {
  const scheduled = useMemo(
    () =>
      articles
        .filter((a) => a.scheduledPublishAt && a.status === 'approved')
        .sort((a, b) => new Date(a.scheduledPublishAt!).getTime() - new Date(b.scheduledPublishAt!).getTime()),
    [articles],
  );

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [reschedDate, setReschedDate] = useState('');
  const [reschedTime, setReschedTime] = useState('12:00');

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      const art = scheduled.find((a) => a.id === id);
      setExpandedId(id);
      if (art?.scheduledPublishAt) {
        setReschedDate(art.scheduledPublishAt.split('T')[0]);
        setReschedTime(art.scheduledPublishAt.split('T')[1]?.slice(0, 5) ?? '12:00');
      }
    }
  };

  const handleReschedule = async (articleId: string) => {
    if (!reschedDate) return;
    const dt = `${reschedDate}T${reschedTime}:00`;
    const ok = await workflow.reschedulePublish(articleId, dt);
    if (ok) setExpandedId(null);
  };

  const formatScheduleDate = (iso: string) => {
    const d = new Date(iso);
    const now = new Date();
    const diffMs = d.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    let relStr = '';
    if (diffDays === 0) relStr = 'Today';
    else if (diffDays === 1) relStr = 'Tomorrow';
    else if (diffDays > 1 && diffDays <= 7) relStr = `In ${diffDays} days`;
    else if (diffDays < 0) relStr = 'Overdue';

    return { dateStr, timeStr, relStr, isOverdue: diffDays < 0, isSoon: diffDays >= 0 && diffDays <= 2 };
  };

  if (scheduled.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-gray-200 dark:border-gray-800 px-5 py-4 flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-brand-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Scheduled Posts</h2>
        </div>
        <div className="px-5 py-8 text-center text-sm text-gray-400 dark:text-gray-500">
          No scheduled posts.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="border-b border-gray-200 dark:border-gray-800 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-brand-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Scheduled Posts</h2>
        </div>
        <span className="text-xs font-medium text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 rounded-full">
          {scheduled.length}
        </span>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-gray-800">
        {scheduled.map((article) => {
          const sched = formatScheduleDate(article.scheduledPublishAt!);
          const isExpanded = expandedId === article.id;

          return (
            <div key={article.id} className="px-5 py-3">
              <div className="flex items-center gap-3">
                {/* Schedule indicator */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-[10px] font-bold leading-tight ${
                  sched.isOverdue
                    ? 'bg-error-50 dark:bg-error-500/10 text-error-600 dark:text-error-400'
                    : sched.isSoon
                      ? 'bg-warning-50 dark:bg-warning-500/10 text-warning-600 dark:text-warning-400'
                      : 'bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400'
                }`}>
                  <span>{new Date(article.scheduledPublishAt!).toLocaleDateString('en-US', { month: 'short' })}</span>
                  <span className="text-sm">{new Date(article.scheduledPublishAt!).getDate()}</span>
                </div>

                {/* Article info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{article.title}</p>
                  <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-500 dark:text-gray-400">
                    <span className="inline-flex items-center gap-0.5"><User className="w-3 h-3" />{article.authorName}</span>
                    <span>&middot;</span>
                    <span className="inline-flex items-center gap-0.5"><FolderOpen className="w-3 h-3" />{catLabels[article.category] ?? article.category}</span>
                  </div>
                </div>

                {/* Schedule time + badge */}
                <div className="flex-shrink-0 text-right">
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{sched.timeStr}</p>
                  {sched.relStr && (
                    <span className={`text-[10px] font-medium ${
                      sched.isOverdue ? 'text-error-500' : sched.isSoon ? 'text-warning-500' : 'text-gray-400'
                    }`}>
                      {sched.relStr}
                    </span>
                  )}
                </div>

                {/* Expand toggle (admin only) */}
                {isAdmin && (
                  <button
                    onClick={() => toggleExpand(article.id)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    aria-label={isExpanded ? 'Collapse' : 'Expand'}
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                )}
              </div>

              {/* Expanded: reschedule / cancel */}
              {isExpanded && isAdmin && (
                <div className="mt-3 ml-[52px] space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-gray-500 mb-1">Date</label>
                      <input
                        type="date"
                        value={reschedDate}
                        onChange={(e) => setReschedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full h-8 px-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-500 mb-1">Time</label>
                      <input
                        type="time"
                        value={reschedTime}
                        onChange={(e) => setReschedTime(e.target.value)}
                        className="w-full h-8 px-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReschedule(article.id)}
                      disabled={!reschedDate || workflow.isSubmitting}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium bg-brand-500 hover:bg-brand-600 text-white disabled:opacity-50 transition-colors"
                    >
                      <CalendarCheck2 className="w-3.5 h-3.5" /> Reschedule
                    </button>
                    <button
                      onClick={() => workflow.cancelSchedule(article.id)}
                      disabled={workflow.isSubmitting}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-error-200 dark:border-error-800 text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-500/10 disabled:opacity-50 transition-colors"
                    >
                      <CalendarX2 className="w-3.5 h-3.5" /> Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
