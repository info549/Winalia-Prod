"use client";

import React, { useState } from 'react';
import {
  Globe, GlobeLock, CalendarClock, Star, StarOff, Pin, PinOff,
  Archive, Clock, CalendarX2, CalendarCheck2,
} from 'lucide-react';
import type { BlogArticleSummary } from '@/types';

interface PublishingWorkflowActions {
  publish: (id: string) => Promise<boolean>;
  unpublish: (id: string, note?: string) => Promise<boolean>;
  archive: (id: string, note?: string) => Promise<boolean>;
  schedulePublish: (id: string, scheduledAt: string, note?: string) => Promise<boolean>;
  reschedulePublish: (id: string, newScheduledAt: string) => Promise<boolean>;
  cancelSchedule: (id: string) => Promise<boolean>;
  toggleFeatured: (id: string) => Promise<boolean>;
  togglePinned: (id: string) => Promise<boolean>;
  isSubmitting: boolean;
}

interface PublishingControlPanelProps {
  article: BlogArticleSummary;
  workflow: PublishingWorkflowActions;
  isAdmin: boolean;
}

export default function PublishingControlPanel({ article, workflow, isAdmin }: PublishingControlPanelProps) {
  const [scheduleMode, setScheduleMode] = useState(false);
  const [schedDate, setSchedDate] = useState(
    article.scheduledPublishAt ? article.scheduledPublishAt.split('T')[0] : '',
  );
  const [schedTime, setSchedTime] = useState(
    article.scheduledPublishAt
      ? article.scheduledPublishAt.split('T')[1]?.slice(0, 5) ?? '12:00'
      : '12:00',
  );
  const [rescheduleMode, setRescheduleMode] = useState(false);

  const isPublished = article.status === 'published';
  const isApproved = article.status === 'approved';
  const isScheduled = !!article.scheduledPublishAt;
  const canPublish = isApproved && isAdmin;
  const canSchedule = (isApproved || article.status === 'pending_review') && isAdmin;

  // ── Read-only view for journalists ──
  if (!isAdmin) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <Globe className="w-4 h-4 text-brand-500" />
          Publishing
        </h3>
        <div className="space-y-2.5 text-sm text-gray-600 dark:text-gray-400">
          {isPublished && (
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-success-500" />
              <span>Published {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}</span>
            </div>
          )}
          {isScheduled && !isPublished && (
            <div className="flex items-center gap-2">
              <CalendarClock className="w-3.5 h-3.5 text-brand-500" />
              <span>Scheduled for {new Date(article.scheduledPublishAt!).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          )}
          {!isPublished && !isScheduled && (
            <p className="text-xs text-gray-400">Not yet published.</p>
          )}
          {article.featured && (
            <div className="flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-warning-400 fill-warning-400" />
              <span>Featured article</span>
            </div>
          )}
          {article.pinned && (
            <div className="flex items-center gap-2">
              <Pin className="w-3.5 h-3.5 text-brand-500" />
              <span>Pinned to top</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Admin view ──
  const handleSchedule = async () => {
    if (!schedDate) return;
    const dt = `${schedDate}T${schedTime}:00`;
    const ok = await workflow.schedulePublish(article.id, dt);
    if (ok) setScheduleMode(false);
  };

  const handleReschedule = async () => {
    if (!schedDate) return;
    const dt = `${schedDate}T${schedTime}:00`;
    const ok = await workflow.reschedulePublish(article.id, dt);
    if (ok) setRescheduleMode(false);
  };

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <Globe className="w-4 h-4 text-brand-500" />
        Publishing
      </h3>

      <div className="space-y-3">
        {/* ── Publish / Unpublish ── */}
        {isPublished ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-success-600 dark:text-success-400">
              <Globe className="w-3.5 h-3.5" />
              <span>Published {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}</span>
            </div>
            <button
              onClick={() => workflow.unpublish(article.id)}
              disabled={workflow.isSubmitting}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors disabled:opacity-50"
            >
              <GlobeLock className="w-4 h-4" />
              Unpublish
            </button>
          </div>
        ) : canPublish && !isScheduled ? (
          <button
            onClick={() => workflow.publish(article.id)}
            disabled={workflow.isSubmitting}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium bg-success-500 hover:bg-success-600 text-white transition-colors disabled:opacity-50"
          >
            <Globe className="w-4 h-4" />
            Publish Now
          </button>
        ) : null}

        {/* ── Schedule ── */}
        {isScheduled && !isPublished ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-brand-600 dark:text-brand-400">
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Scheduled for {new Date(article.scheduledPublishAt!).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            {rescheduleMode ? (
              <div className="space-y-2 p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-gray-500 mb-1">Date</label>
                    <input type="date" value={schedDate} onChange={(e) => setSchedDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full h-8 px-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500" />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-500 mb-1">Time</label>
                    <input type="time" value={schedTime} onChange={(e) => setSchedTime(e.target.value)} className="w-full h-8 px-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleReschedule} disabled={!schedDate || workflow.isSubmitting} className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium bg-brand-500 hover:bg-brand-600 text-white disabled:opacity-50">
                    <CalendarCheck2 className="w-3.5 h-3.5" /> Reschedule
                  </button>
                  <button onClick={() => setRescheduleMode(false)} className="px-2 py-1.5 rounded-lg text-xs border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setRescheduleMode(true)}
                  disabled={workflow.isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg text-xs font-medium border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                >
                  <Clock className="w-3.5 h-3.5" /> Reschedule
                </button>
                <button
                  onClick={() => workflow.cancelSchedule(article.id)}
                  disabled={workflow.isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg text-xs font-medium border border-error-200 dark:border-error-800 text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-500/10 transition-colors disabled:opacity-50"
                >
                  <CalendarX2 className="w-3.5 h-3.5" /> Cancel
                </button>
              </div>
            )}
          </div>
        ) : canSchedule && !isPublished ? (
          scheduleMode ? (
            <div className="space-y-2 p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Schedule Publish</p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-gray-500 mb-1">Date</label>
                  <input type="date" value={schedDate} onChange={(e) => setSchedDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full h-8 px-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500" />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-500 mb-1">Time</label>
                  <input type="time" value={schedTime} onChange={(e) => setSchedTime(e.target.value)} className="w-full h-8 px-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500" />
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={handleSchedule} disabled={!schedDate || workflow.isSubmitting} className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium bg-brand-500 hover:bg-brand-600 text-white disabled:opacity-50">
                  <CalendarClock className="w-3.5 h-3.5" /> Schedule
                </button>
                <button onClick={() => setScheduleMode(false)} className="px-2 py-1.5 rounded-lg text-xs border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">Cancel</button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setScheduleMode(true)}
              disabled={workflow.isSubmitting}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors disabled:opacity-50"
            >
              <CalendarClock className="w-4 h-4" />
              Schedule Publish
            </button>
          )
        ) : null}

        {/* ── Archive (published only) ── */}
        {isPublished && (
          <button
            onClick={() => workflow.archive(article.id)}
            disabled={workflow.isSubmitting}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            <Archive className="w-4 h-4" />
            Archive
          </button>
        )}

        {/* ── Divider ── */}
        {isPublished && (
          <div className="border-t border-gray-100 dark:border-gray-800 pt-3 space-y-2">
            <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Display Options</p>

            {/* Featured toggle */}
            <button
              onClick={() => workflow.toggleFeatured(article.id)}
              disabled={workflow.isSubmitting}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                article.featured
                  ? 'bg-warning-50 dark:bg-warning-500/10 text-warning-700 dark:text-warning-400 ring-1 ring-warning-200 dark:ring-warning-500/30'
                  : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              } disabled:opacity-50`}
            >
              {article.featured ? <Star className="w-4 h-4 fill-current" /> : <StarOff className="w-4 h-4" />}
              <span className="flex-1 text-left font-medium">{article.featured ? 'Featured' : 'Feature'}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${article.featured ? 'bg-warning-100 dark:bg-warning-500/20 text-warning-600 dark:text-warning-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                {article.featured ? 'ON' : 'OFF'}
              </span>
            </button>

            {/* Pinned toggle */}
            <button
              onClick={() => workflow.togglePinned(article.id)}
              disabled={workflow.isSubmitting}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                article.pinned
                  ? 'bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 ring-1 ring-brand-200 dark:ring-brand-500/30'
                  : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              } disabled:opacity-50`}
            >
              {article.pinned ? <Pin className="w-4 h-4" /> : <PinOff className="w-4 h-4" />}
              <span className="flex-1 text-left font-medium">{article.pinned ? 'Pinned' : 'Pin to Top'}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${article.pinned ? 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                {article.pinned ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
