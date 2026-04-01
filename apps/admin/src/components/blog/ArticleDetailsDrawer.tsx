"use client";

import React, { useRef, useState } from 'react';
import {
  X, Send, CheckCircle, XCircle, Globe, Archive, Unlock,
  MessageCircle, User, Calendar, FolderOpen, Tag, Lock,
} from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import StatusPill from './StatusPill';
import StatusTimeline from './StatusTimeline';
import PublishingControlPanel from './PublishingControlPanel';
import AuditLogList from './AuditLogList';
import { useBlogAuditLogs } from '@/hooks/data/useBlogAuditLogs';
import { getStatusLabel } from '@/lib/blog/statusUtils';
import { ARTICLE_STATUS_TRANSITIONS, LOCKED_STATUSES } from '@/types';
import type { BlogArticleSummary, BlogArticleStatus } from '@/types';

interface WorkflowActions {
  submitForReview: (id: string) => Promise<boolean>;
  requestRevision: (id: string, note?: string) => Promise<boolean>;
  approve: (id: string, note?: string) => Promise<boolean>;
  reject: (id: string, note?: string) => Promise<boolean>;
  publish: (id: string) => Promise<boolean>;
  unpublish: (id: string, note?: string) => Promise<boolean>;
  archive: (id: string, note?: string) => Promise<boolean>;
  unlock: (id: string) => Promise<boolean>;
  schedulePublish: (id: string, scheduledAt: string, note?: string) => Promise<boolean>;
  reschedulePublish: (id: string, newScheduledAt: string) => Promise<boolean>;
  cancelSchedule: (id: string) => Promise<boolean>;
  toggleFeatured: (id: string) => Promise<boolean>;
  togglePinned: (id: string) => Promise<boolean>;
  isLockedForUser: (article: BlogArticleSummary) => boolean;
  isSubmitting: boolean;
}

interface ArticleDetailsDrawerProps {
  article: BlogArticleSummary;
  onClose: () => void;
  workflow: WorkflowActions;
  isAdmin: boolean;
}

const categoryLabels: Record<string, string> = {
  news: 'News', guide: 'Guide', update: 'Platform Update', esports: 'Esports', community: 'Community',
};

export default function ArticleDetailsDrawer({
  article,
  onClose,
  workflow,
  isAdmin,
}: ArticleDetailsDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(drawerRef, true);
  useEscapeKey(true, onClose);

  const [noteInput, setNoteInput] = useState('');
  const [showNoteFor, setShowNoteFor] = useState<string | null>(null);

  const locked = workflow.isLockedForUser(article);
  const transitions = ARTICLE_STATUS_TRANSITIONS[article.status] ?? [];

  const handleAction = async (action: string) => {
    const note = noteInput.trim() || undefined;
    let ok = false;

    switch (action) {
      case 'pending_review':
        ok = await workflow.submitForReview(article.id);
        break;
      case 'revision_required':
        ok = await workflow.requestRevision(article.id, note);
        break;
      case 'approved':
        ok = await workflow.approve(article.id, note);
        break;
      case 'rejected':
        ok = await workflow.reject(article.id, note);
        break;
      case 'published':
        ok = await workflow.publish(article.id);
        break;
      case 'archived':
        ok = await workflow.archive(article.id, note);
        break;
      case 'unlock':
        ok = await workflow.unlock(article.id);
        break;
    }

    if (ok) {
      setNoteInput('');
      setShowNoteFor(null);
    }
  };

  /** Map a target status to its button config. */
  function getButtonConfig(target: BlogArticleStatus) {
    switch (target) {
      case 'pending_review':
        return { label: 'Submit for Review', icon: Send, color: 'bg-brand-500 hover:bg-brand-600 text-white', needsNote: false, adminOnly: false };
      case 'revision_required':
        return { label: 'Request Revision', icon: MessageCircle, color: 'bg-orange-500 hover:bg-orange-600 text-white', needsNote: true, adminOnly: true };
      case 'approved':
        return { label: 'Approve', icon: CheckCircle, color: 'bg-success-500 hover:bg-success-600 text-white', needsNote: true, adminOnly: true };
      case 'rejected':
        return { label: 'Reject', icon: XCircle, color: 'bg-error-500 hover:bg-error-600 text-white', needsNote: true, adminOnly: true };
      case 'published':
        return { label: 'Publish Now', icon: Globe, color: 'bg-success-500 hover:bg-success-600 text-white', needsNote: false, adminOnly: true };
      case 'archived':
        return { label: 'Archive', icon: Archive, color: 'border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800', needsNote: true, adminOnly: true };
      default:
        return { label: target, icon: Send, color: 'bg-gray-500 text-white', needsNote: false, adminOnly: false };
    }
  }

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-labelledby="drawer-title"
        className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-6 py-5 border-b border-gray-200 dark:border-gray-800 flex-shrink-0 bg-gray-50 dark:bg-gray-800/50">
          <div className="min-w-0 flex-1">
            <h2 id="drawer-title" className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">
              {article.title}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <StatusPill status={article.status} />
              {locked && (
                <span className="inline-flex items-center gap-1 text-xs text-warning-600 dark:text-warning-400">
                  <Lock className="w-3 h-3" />
                  Locked
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {/* Meta info */}
          <div className="px-6 py-4 space-y-3 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <User className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{article.authorName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <FolderOpen className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{categoryLabels[article.category] ?? article.category}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Created {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            {article.publishedAt && (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Globe className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Published {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            )}
            {article.tags.length > 0 && (
              <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Tag className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-1">
                  {article.tags.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {article.excerpt && (
              <p className="text-sm text-gray-500 dark:text-gray-400 italic leading-relaxed pt-1">
                {article.excerpt}
              </p>
            )}
          </div>

          {/* Publishing Control Panel */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <PublishingControlPanel article={article} workflow={workflow} isAdmin={isAdmin} />
          </div>

          {/* Workflow Actions */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Actions</h3>

            {transitions.length === 0 && !isAdmin ? (
              <p className="text-xs text-gray-400 dark:text-gray-500">No actions available for this status.</p>
            ) : (
              <div className="space-y-2">
                {transitions.map((target) => {
                  const cfg = getButtonConfig(target);
                  if (cfg.adminOnly && !isAdmin) return null;

                  return (
                    <div key={target}>
                      {cfg.needsNote && showNoteFor === target ? (
                        <div className="space-y-2">
                          <textarea
                            value={noteInput}
                            onChange={(e) => setNoteInput(e.target.value)}
                            placeholder="Add a note (optional)..."
                            rows={2}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500 resize-none"
                            autoFocus
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAction(target)}
                              disabled={workflow.isSubmitting}
                              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${cfg.color}`}
                            >
                              <cfg.icon className="w-4 h-4" />
                              {cfg.label}
                            </button>
                            <button
                              onClick={() => { setShowNoteFor(null); setNoteInput(''); }}
                              className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            if (cfg.needsNote) {
                              setShowNoteFor(target);
                            } else {
                              handleAction(target);
                            }
                          }}
                          disabled={workflow.isSubmitting}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${cfg.color}`}
                        >
                          <cfg.icon className="w-4 h-4" />
                          {cfg.label}
                        </button>
                      )}
                    </div>
                  );
                })}

                {/* Unlock button for rejected/archived */}
                {isAdmin && (article.status === 'rejected' || article.status === 'archived') && (
                  <button
                    onClick={() => handleAction('unlock')}
                    disabled={workflow.isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    <Unlock className="w-4 h-4" />
                    Unlock (Return to Draft)
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Status Timeline */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Status History</h3>
            <StatusTimeline history={article.statusHistory} />
          </div>

          {/* Audit Log */}
          {isAdmin && <AuditLogSection articleId={article.id} />}
        </div>
      </div>
    </div>
  );
}

function AuditLogSection({ articleId }: { articleId: string }) {
  const { paginatedLogs, loading } = useBlogAuditLogs({ articleId });

  return (
    <div className="px-6 py-4">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Audit Log</h3>
      {loading ? (
        <p className="text-xs text-gray-400">Loading...</p>
      ) : (
        <AuditLogList logs={paginatedLogs} />
      )}
    </div>
  );
}
