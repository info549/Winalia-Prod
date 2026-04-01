"use client";

import React, { useRef, useState, useEffect } from 'react';
import {
  X, CheckCircle, XCircle, MessageCircle, CalendarClock,
  User, Calendar, FolderOpen, Tag, Image, FileText, Link2,
  Edit3, Save, RotateCcw, Clock, Globe,
} from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import StatusPill from './StatusPill';
import StatusTimeline from './StatusTimeline';
import PublishingControlPanel from './PublishingControlPanel';
import AuditLogList from './AuditLogList';
import { useBlogAuditLogs } from '@/hooks/data/useBlogAuditLogs';
import { getBlogArticleById } from '@/lib/data';
import { sanitizeHTML } from '@/lib/sanitize';
import { BLOG_CATEGORIES } from '@/types';
import type { BlogArticle, BlogArticleSummary } from '@/types';

interface ReviewWorkflowActions {
  approve: (id: string, note?: string) => Promise<boolean>;
  reject: (id: string, note?: string) => Promise<boolean>;
  requestRevision: (id: string, note?: string) => Promise<boolean>;
  schedulePublish: (id: string, scheduledAt: string, note?: string) => Promise<boolean>;
  reschedulePublish: (id: string, newScheduledAt: string) => Promise<boolean>;
  cancelSchedule: (id: string) => Promise<boolean>;
  publish: (id: string) => Promise<boolean>;
  unpublish: (id: string, note?: string) => Promise<boolean>;
  archive: (id: string, note?: string) => Promise<boolean>;
  toggleFeatured: (id: string) => Promise<boolean>;
  togglePinned: (id: string) => Promise<boolean>;
  inlineEdit: (id: string, updates: Partial<BlogArticleSummary>) => Promise<boolean>;
  isSubmitting: boolean;
}

interface ReviewDrawerProps {
  article: BlogArticleSummary;
  onClose: () => void;
  workflow: ReviewWorkflowActions;
}

type ActivePanel = 'content' | 'meta' | 'actions' | 'history' | 'audit';

const catLabels: Record<string, string> = {
  news: 'News', guide: 'Guide', update: 'Platform Update', esports: 'Esports', community: 'Community',
};

export default function ReviewDrawer({ article, onClose, workflow }: ReviewDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(drawerRef, true);
  useEscapeKey(true, onClose);

  const fullArticle = getBlogArticleById(article.id);
  const [activePanel, setActivePanel] = useState<ActivePanel>('content');
  const [actionMode, setActionMode] = useState<'approve'|'reject'|'revision'|'schedule'|null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('12:00');

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(article.title);
  const [editExcerpt, setEditExcerpt] = useState(article.excerpt);
  const [editSlug, setEditSlug] = useState(article.slug);
  const [editTags, setEditTags] = useState(article.tags.join(', '));
  const [editCategory, setEditCategory] = useState(article.category);

  useEffect(() => {
    setEditTitle(article.title);
    setEditExcerpt(article.excerpt);
    setEditSlug(article.slug);
    setEditTags(article.tags.join(', '));
    setEditCategory(article.category);
  }, [article]);

  const resetEdits = () => { setEditTitle(article.title); setEditExcerpt(article.excerpt); setEditSlug(article.slug); setEditTags(article.tags.join(', ')); setEditCategory(article.category); setIsEditing(false); };

  const handleSaveEdits = async () => {
    const tags = editTags.split(',').map((t) => t.trim()).filter(Boolean);
    const ok = await workflow.inlineEdit(article.id, { title: editTitle, excerpt: editExcerpt, slug: editSlug, tags, category: editCategory as BlogArticle['category'] });
    if (ok) setIsEditing(false);
  };

  const handleAction = async () => {
    const note = noteInput.trim() || undefined;
    let ok = false;
    switch (actionMode) {
      case 'approve': ok = await workflow.approve(article.id, note); break;
      case 'reject': ok = await workflow.reject(article.id, note); break;
      case 'revision': ok = await workflow.requestRevision(article.id, note); break;
      case 'schedule':
        if (!scheduledDate) return;
        ok = await workflow.schedulePublish(article.id, `${scheduledDate}T${scheduledTime}:00`, note);
        break;
    }
    if (ok) { setActionMode(null); setNoteInput(''); setScheduledDate(''); setScheduledTime('12:00'); }
  };

  const wordCount = fullArticle ? fullArticle.content.replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));
  const tabs: { key: ActivePanel; label: string }[] = [{ key: 'content', label: 'Content' }, { key: 'meta', label: 'Details' }, { key: 'actions', label: 'Actions' }, { key: 'history', label: 'History' }, { key: 'audit', label: 'Audit Log' }];

  return (
    <div className="fixed inset-0 z-[9998] flex justify-end">
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50" onClick={onClose} />
      <div ref={drawerRef} role="dialog" aria-labelledby="review-drawer-title" className="relative w-full max-w-2xl bg-white dark:bg-gray-900 shadow-theme-xl flex flex-col overflow-hidden animate-in slide-in-from-right">
        {/* Header */}
        <div className="flex-shrink-0 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-start justify-between gap-3 px-6 py-4">
            <div className="min-w-0 flex-1">
              <h2 id="review-drawer-title" className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">Review Article</h2>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <StatusPill status={article.status} />
                {article.scheduledPublishAt && <span className="inline-flex items-center gap-1 text-xs text-brand-600 dark:text-brand-400"><CalendarClock className="w-3 h-3" />Scheduled {new Date(article.scheduledPublishAt).toLocaleDateString()}</span>}
                <span className="text-xs text-gray-400 dark:text-gray-500">{wordCount} words &middot; {readTime} min read</span>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0" aria-label="Close drawer"><X className="w-4 h-4" /></button>
          </div>
          <div className="flex px-6 gap-1">
            {tabs.map((tab) => (<button key={tab.key} onClick={() => setActivePanel(tab.key)} className={`px-3 py-2 text-sm font-medium rounded-t-lg transition-colors ${activePanel === tab.key ? 'text-brand-600 dark:text-brand-400 border-b-2 border-brand-500' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}>{tab.label}</button>))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Content Panel */}
          {activePanel === 'content' && (
            <div className="px-6 py-5">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{article.title}</h3>
              {article.coverImageUrl && (
                <div className="mb-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                  <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200 dark:border-gray-800"><Image className="w-3.5 h-3.5 text-gray-400" /><span className="text-xs text-gray-500 dark:text-gray-400">Cover Image</span></div>
                  <div className="p-3"><div className="w-full h-40 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-xs text-gray-400">{article.coverImageUrl}</div></div>
                </div>
              )}
              {article.excerpt && <div className="mb-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800"><p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">{article.excerpt}</p></div>}
              {fullArticle ? <div className="prose prose-sm dark:prose-invert max-w-none"><div dangerouslySetInnerHTML={{ __html: sanitizeHTML(fullArticle.content) }} /></div> : <p className="text-sm text-gray-400 italic">Content not available.</p>}
              {article.coverImageUrl && (
                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Attachments</h4>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800"><Image className="w-4 h-4 text-gray-400 flex-shrink-0" /><span className="text-xs text-gray-600 dark:text-gray-400 truncate">{article.coverImageUrl}</span></div>
                </div>
              )}
            </div>
          )}

          {/* Meta / Details Panel */}
          {activePanel === 'meta' && (
            <div className="px-6 py-5 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Article Metadata</h3>
                {!isEditing ? (
                  <button onClick={() => setIsEditing(true)} className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700"><Edit3 className="w-3.5 h-3.5" />Edit</button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button onClick={resetEdits} className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400"><RotateCcw className="w-3 h-3" />Cancel</button>
                    <button onClick={handleSaveEdits} disabled={workflow.isSubmitting} className="inline-flex items-center gap-1 text-xs font-medium text-white bg-brand-500 hover:bg-brand-600 px-2.5 py-1 rounded-lg disabled:opacity-50"><Save className="w-3 h-3" />Save</button>
                  </div>
                )}
              </div>
              {/* Title */}
              <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Title</label>{isEditing ? <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500" /> : <p className="text-sm text-gray-900 dark:text-white">{article.title}</p>}</div>
              {/* Slug */}
              <div><label className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 mb-1"><Link2 className="w-3 h-3" />Slug (URL)</label>{isEditing ? <input type="text" value={editSlug} onChange={(e) => setEditSlug(e.target.value)} className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500 font-mono" /> : <p className="text-sm text-gray-700 dark:text-gray-300 font-mono">/blog/{article.slug}</p>}</div>
              {/* Excerpt */}
              <div><label className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 mb-1"><FileText className="w-3 h-3" />Excerpt / Meta Description</label>{isEditing ? <><textarea value={editExcerpt} onChange={(e) => setEditExcerpt(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500 resize-none" /><p className="text-xs text-gray-400 mt-1">{editExcerpt.length}/160 chars</p></> : <p className="text-sm text-gray-600 dark:text-gray-400 italic">{article.excerpt || '—'}</p>}</div>
              {/* Category */}
              <div><label className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 mb-1"><FolderOpen className="w-3 h-3" />Category</label>{isEditing ? <select value={editCategory} onChange={(e) => setEditCategory(e.target.value as BlogArticle['category'])} className="h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500">{BLOG_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</select> : <p className="text-sm text-gray-700 dark:text-gray-300">{catLabels[article.category] ?? article.category}</p>}</div>
              {/* Tags */}
              <div><label className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 mb-1"><Tag className="w-3 h-3" />Tags</label>{isEditing ? <input type="text" value={editTags} onChange={(e) => setEditTags(e.target.value)} placeholder="tag1, tag2" className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500" /> : <div className="flex flex-wrap gap-1">{article.tags.length > 0 ? article.tags.map((t) => <span key={t} className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">{t}</span>) : <span className="text-sm text-gray-400">—</span>}</div>}</div>
              {/* SEO Preview */}
              <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
                <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">SEO Preview</h4>
                <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-4 bg-gray-50 dark:bg-gray-800/30">
                  <p className="text-brand-600 dark:text-brand-400 text-base font-medium leading-tight truncate">{isEditing ? editTitle : article.title}</p>
                  <p className="text-xs text-success-700 dark:text-success-400 mt-1 font-mono truncate">winalia.com/blog/{isEditing ? editSlug : article.slug}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{isEditing ? editExcerpt : article.excerpt}</p>
                </div>
              </div>
              {/* Author & dates */}
              <div className="pt-3 border-t border-gray-200 dark:border-gray-800 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><User className="w-3.5 h-3.5" /><span>{article.authorName}</span></div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Calendar className="w-3.5 h-3.5" /><span>Created {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Clock className="w-3.5 h-3.5" /><span>Updated {new Date(article.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
                {article.publishedAt && <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Globe className="w-3.5 h-3.5" /><span>Published {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></div>}
              </div>
            </div>
          )}

          {/* Actions Panel */}
          {activePanel === 'actions' && (
            <div className="px-6 py-5 space-y-4">
              {/* Publishing Control Panel */}
              <PublishingControlPanel article={article} workflow={workflow} isAdmin={true} />

              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Review Actions</h3>
              {article.status !== 'pending_review' && article.status !== 'approved' ? (
                <p className="text-sm text-gray-400 dark:text-gray-500">No review actions available for &ldquo;{article.status.replace('_', ' ')}&rdquo; status.</p>
              ) : actionMode ? (
                <div className="space-y-3 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">{actionMode === 'schedule' ? 'Schedule Publish' : actionMode === 'revision' ? 'Request Revision' : actionMode}</p>
                  {actionMode === 'schedule' && (
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className="block text-xs text-gray-500 mb-1">Date</label><input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500" /></div>
                      <div><label className="block text-xs text-gray-500 mb-1">Time</label><input type="time" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500" /></div>
                    </div>
                  )}
                  <textarea value={noteInput} onChange={(e) => setNoteInput(e.target.value)} placeholder={actionMode === 'reject' ? 'Reason for rejection...' : actionMode === 'revision' ? 'What needs to be changed...' : 'Add a note (optional)...'} rows={3} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm text-gray-900 dark:text-white outline-none focus:border-brand-500 resize-none" autoFocus />
                  <div className="flex gap-2">
                    <button onClick={handleAction} disabled={workflow.isSubmitting || (actionMode === 'schedule' && !scheduledDate) || (actionMode === 'reject' && !noteInput.trim())} className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${actionMode === 'approve' || actionMode === 'schedule' ? 'bg-success-500 hover:bg-success-600 text-white' : actionMode === 'reject' ? 'bg-error-500 hover:bg-error-600 text-white' : 'bg-orange-500 hover:bg-orange-600 text-white'}`}>
                      {actionMode === 'approve' && <><CheckCircle className="w-4 h-4" />Approve</>}
                      {actionMode === 'reject' && <><XCircle className="w-4 h-4" />Reject</>}
                      {actionMode === 'revision' && <><MessageCircle className="w-4 h-4" />Request Revision</>}
                      {actionMode === 'schedule' && <><CalendarClock className="w-4 h-4" />Schedule</>}
                    </button>
                    <button onClick={() => { setActionMode(null); setNoteInput(''); }} className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setActionMode('approve')} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-success-300 dark:hover:border-success-700 hover:bg-success-50 dark:hover:bg-success-500/10 transition-colors group"><CheckCircle className="w-6 h-6 text-success-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-success-700 dark:group-hover:text-success-400">Approve</span></button>
                  <button onClick={() => setActionMode('reject')} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-error-300 dark:hover:border-error-700 hover:bg-error-50 dark:hover:bg-error-500/10 transition-colors group"><XCircle className="w-6 h-6 text-error-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-error-700 dark:group-hover:text-error-400">Reject</span></button>
                  <button onClick={() => setActionMode('revision')} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-orange-300 dark:hover:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors group"><MessageCircle className="w-6 h-6 text-orange-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-orange-700 dark:group-hover:text-orange-400">Request Revision</span></button>
                  <button onClick={() => setActionMode('schedule')} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors group"><CalendarClock className="w-6 h-6 text-brand-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-brand-700 dark:group-hover:text-brand-400">Schedule Publish</span></button>
                  {article.status === 'approved' && (
                    <button onClick={() => workflow.publish(article.id)} disabled={workflow.isSubmitting} className="col-span-2 flex items-center justify-center gap-2 p-4 rounded-xl bg-success-500 hover:bg-success-600 text-white font-medium transition-colors disabled:opacity-50"><Globe className="w-5 h-5" />Publish Now</button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* History Panel */}
          {activePanel === 'history' && (
            <div className="px-6 py-5">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Status History</h3>
              <StatusTimeline history={article.statusHistory} />
            </div>
          )}

          {/* Audit Log Panel */}
          {activePanel === 'audit' && (
            <ReviewAuditPanel articleId={article.id} />
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewAuditPanel({ articleId }: { articleId: string }) {
  const { paginatedLogs, loading } = useBlogAuditLogs({ articleId });

  return (
    <div className="px-6 py-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Audit Log</h3>
      {loading ? (
        <p className="text-xs text-gray-400">Loading...</p>
      ) : (
        <AuditLogList logs={paginatedLogs} />
      )}
    </div>
  );
}
