"use client";

import React, { useCallback, useRef, useState } from 'react';
import { X, Plus, History, Bookmark } from 'lucide-react';
import { useArticleVersions } from '@/hooks/data/useArticleVersions';
import VersionsDrawer from './VersionsDrawer';
import SeoSection from './SeoSection';
import TagMultiSelect from './TagMultiSelect';
import CategorySelect from './CategorySelect';
import type { ArticleVersion, ArticleVersionMeta, BlogCategory } from '@/types';
import EditorToolbar from './EditorToolbar';
import EditorPreview from './EditorPreview';
import WordCount from './WordCount';
import { useArticleEditor } from './hooks/useArticleEditor';
import { useAutosave } from './hooks/useAutosave';
import { MediaLibraryModal } from '../media';
import { sanitizeHTML } from '@/lib/sanitize';
import type { ArticleEditorState } from './hooks/useArticleEditor';

interface ArticleEditorProps {
  /** Initial article data for editing an existing article */
  initialData?: Partial<ArticleEditorState>;
  /** Called on autosave and manual save */
  onSave?: (data: ArticleEditorState) => void;
  /** Called when user clicks "Submit for Review" or "Publish" */
  onSubmit?: (data: ArticleEditorState) => void;
  /** Called when user requests to insert an image via Media Library */
  onMediaLibraryOpen?: (insertCallback: (url: string, alt?: string) => void) => void;
  /** Whether the current user can publish directly */
  canPublish?: boolean;
  /** Article ID for version tracking (enables revision history when set) */
  articleId?: string;
  /** Current editor user ID */
  editorId?: string;
  /** Current editor display name */
  editorName?: string;
  /** Available blog categories for the category selector */
  availableCategories?: { slug: BlogCategory; name: string; featured: boolean }[];
  /** Available blog tags for the tag multi-select */
  availableTags?: { slug: string; name: string }[];
}

export default function ArticleEditor({
  initialData,
  onSave,
  onSubmit,
  onMediaLibraryOpen,
  canPublish = false,
  articleId,
  editorId = '',
  editorName = '',
  availableCategories = [],
  availableTags = [],
}: ArticleEditorProps) {
  const {
    state,
    updateField,
    mode,
    setMode,
    activeTab,
    setActiveTab,
    editorRef,
    textareaRef,
    execFormat,
    handleContentChange,
    handleKeyDown,
    insertImage,
    markSlugManual,
    resetSlugAuto,
    isSlugManual,
  } = useArticleEditor({ initialState: initialData });

  // ── Version history ──
  const versionsEnabled = !!articleId;
  const versionHook = useArticleVersions({
    articleId: articleId ?? '',
    currentEditorId: editorId,
    currentEditorName: editorName,
  });
  const [showVersions, setShowVersions] = useState(false);
  const lastVersionTimeRef = useRef<number>(Date.now());

  const buildMeta = useCallback((): ArticleVersionMeta => ({
    title: state.title,
    excerpt: state.excerpt,
    slug: state.slug,
    tags: state.tags,
    coverImageUrl: state.coverImageUrl || undefined,
    category: (state.category as BlogCategory) || 'news',
  }), [state.title, state.excerpt, state.slug, state.tags, state.coverImageUrl, state.category]);

  const handleAutosave = useCallback(
    () => {
      onSave?.(state);
      // Append a version if >1 min since last version
      if (versionsEnabled) {
        const now = Date.now();
        if (now - lastVersionTimeRef.current >= 60_000) {
          versionHook.addVersion(state.content, buildMeta(), 'autosave');
          lastVersionTimeRef.current = now;
        }
      }
    },
    [onSave, state, versionsEnabled, versionHook, buildMeta],
  );

  const handleManualCheckpoint = useCallback(() => {
    if (!versionsEnabled) return;
    versionHook.addVersion(state.content, buildMeta(), 'checkpoint');
    lastVersionTimeRef.current = Date.now();
  }, [versionsEnabled, versionHook, state.content, buildMeta]);

  const handleRestore = useCallback((version: ArticleVersion) => {
    updateField('title', version.meta.title);
    updateField('content', version.content);
    updateField('excerpt', version.meta.excerpt);
    updateField('tags', version.meta.tags);
    updateField('coverImageUrl', version.meta.coverImageUrl ?? '');
    // Sync richtext editor DOM
    if (editorRef.current) {
      editorRef.current.innerHTML = version.content;
    }
  }, [updateField, editorRef]);

  const { lastSavedAt, isDirty, saveNow } = useAutosave({
    content: state.content + state.title + state.excerpt,
    onSave: handleAutosave,
    delay: 2000,
    enabled: !!onSave,
  });

  // Media library state: stores the callback to invoke on asset selection
  const [mediaTarget, setMediaTarget] = useState<'editor' | 'cover' | 'og' | null>(null);

  const handleImageInsert = useCallback(() => {
    if (onMediaLibraryOpen) {
      onMediaLibraryOpen(insertImage);
    } else {
      setMediaTarget('editor');
    }
  }, [onMediaLibraryOpen, insertImage]);

  const handleMediaSelect = useCallback(
    (url: string, alt: string) => {
      if (mediaTarget === 'editor') {
        insertImage(url, alt);
      } else if (mediaTarget === 'cover') {
        updateField('coverImageUrl', url);
      } else if (mediaTarget === 'og') {
        updateField('ogImageUrl', url);
      }
      setMediaTarget(null);
    },
    [mediaTarget, insertImage, updateField],
  );

  const handleSubmit = useCallback(() => {
    saveNow();
    onSubmit?.(state);
  }, [saveNow, onSubmit, state]);

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* ── Main editor column ── */}
      <div className="flex-1 min-w-0">
        {/* Title */}
        <input
          type="text"
          value={state.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Article title..."
          className="w-full text-2xl lg:text-3xl font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 mb-4"
          aria-label="Article title"
        />

        {/* Editor card */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
          <EditorToolbar
            mode={mode}
            activeTab={activeTab}
            onFormat={execFormat}
            onModeChange={setMode}
            onTabChange={setActiveTab}
            onImageInsert={handleImageInsert}
          />

          {/* Editor / Preview area */}
          <div className="min-h-[400px] max-h-[70vh] overflow-y-auto">
            {activeTab === 'write' ? (
              mode === 'richtext' ? (
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={handleContentChange}
                  onKeyDown={handleKeyDown}
                  className="px-6 py-5 min-h-[400px] outline-none text-gray-800 dark:text-gray-200 leading-relaxed [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mt-6 [&_h1]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:mt-4 [&_h4]:mb-2 [&_p]:my-2 [&_a]:text-brand-500 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-brand-500 [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-3 [&_blockquote]:text-gray-500 [&_blockquote]:italic [&_pre]:bg-gray-100 [&_pre]:dark:bg-gray-800 [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:my-3 [&_pre]:text-sm [&_pre]:overflow-x-auto [&_code]:bg-gray-100 [&_code]:dark:bg-gray-800 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-4 [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:my-2 [&_li]:my-1 [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_th]:border [&_th]:border-gray-200 [&_th]:dark:border-gray-700 [&_th]:px-3 [&_th]:py-2 [&_td]:border [&_td]:border-gray-200 [&_td]:dark:border-gray-700 [&_td]:px-3 [&_td]:py-2"
                  role="textbox"
                  aria-multiline="true"
                  aria-label="Article content editor"
                  dangerouslySetInnerHTML={
                    state.content && !editorRef.current?.innerHTML
                      ? { __html: sanitizeHTML(state.content) }
                      : undefined
                  }
                />
              ) : (
                <textarea
                  ref={textareaRef}
                  value={state.content}
                  onChange={(e) => updateField('content', e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Write your article in Markdown..."
                  className="w-full min-h-[400px] px-6 py-5 bg-transparent border-none outline-none resize-none font-mono text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 leading-relaxed"
                  aria-label="Article content editor (Markdown)"
                />
              )
            ) : (
              <EditorPreview content={state.content} title={state.title} />
            )}
          </div>

          <WordCount
            content={state.content}
            isDirty={isDirty}
            lastSavedAt={lastSavedAt}
          />
        </div>
      </div>

      {/* ── Sidebar / metadata panel ── */}
      <div className="w-full lg:w-80 flex-shrink-0 space-y-5">
        {/* Actions */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Publish</h3>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                saveNow();
                onSave?.(state);
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
            >
              {canPublish ? 'Publish' : 'Submit for Review'}
            </button>
          </div>
        </div>

        {/* Excerpt */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Excerpt</h3>
          <textarea
            value={state.excerpt}
            onChange={(e) => updateField('excerpt', e.target.value)}
            placeholder="Brief summary of the article..."
            rows={3}
            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-brand-500 resize-none"
            aria-label="Article excerpt"
          />
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            {state.excerpt.length}/300 characters
          </p>
        </div>

        {/* Cover Image */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Cover Image</h3>
          {state.coverImageUrl ? (
            <div className="relative group">
              <img
                src={state.coverImageUrl}
                alt="Cover"
                className="w-full h-40 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => updateField('coverImageUrl', '')}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove cover image"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setMediaTarget('cover')}
              className="w-full h-32 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center gap-2 text-gray-400 dark:text-gray-500 hover:border-brand-500 hover:text-brand-500 dark:hover:border-brand-500 dark:hover:text-brand-400 transition-colors"
            >
              <Plus className="w-6 h-6" />
              <span className="text-xs font-medium">Add cover image</span>
            </button>
          )}
        </div>

        {/* Revision History */}
        {versionsEnabled && (
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Revision History</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{versionHook.stats.total} version{versionHook.stats.total !== 1 ? 's' : ''} saved</p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setShowVersions(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <History className="w-4 h-4" /> View History
              </button>
              <button
                type="button"
                onClick={handleManualCheckpoint}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-brand-200 dark:border-brand-500/30 bg-brand-50 dark:bg-brand-500/10 px-4 py-2.5 text-sm font-medium text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors"
              >
                <Bookmark className="w-4 h-4" /> Save Checkpoint
              </button>
            </div>
          </div>
        )}

        {/* SEO & Metadata */}
        <SeoSection
          state={state}
          updateField={updateField}
          markSlugManual={markSlugManual}
          resetSlugAuto={resetSlugAuto}
          isSlugManual={isSlugManual}
          onOgImageSelect={() => setMediaTarget('og')}
        />

        {/* Category */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Category</h3>
          {availableCategories.length > 0 ? (
            <CategorySelect
              value={(state.category as BlogCategory) || 'news'}
              options={availableCategories}
              onChange={(slug) => updateField('category', slug)}
            />
          ) : (
            <p className="text-xs text-gray-400">No categories available</p>
          )}
        </div>

        {/* Tags */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Tags</h3>
          <TagMultiSelect
            selected={state.tags}
            options={availableTags}
            onChange={(tags) => updateField('tags', tags)}
            allowCreate
          />
        </div>
      </div>

      {/* Media Library Modal */}
      {mediaTarget && (
        <MediaLibraryModal
          onClose={() => setMediaTarget(null)}
          onSelect={handleMediaSelect}
        />
      )}

      {/* Versions Drawer */}
      {showVersions && versionsEnabled && (
        <VersionsDrawer
          versions={versionHook.versions}
          onClose={() => setShowVersions(false)}
          onRestore={handleRestore}
          diffVersions={versionHook.diffVersions}
          diffMeta={versionHook.diffMeta}
        />
      )}
    </div>
  );
}
