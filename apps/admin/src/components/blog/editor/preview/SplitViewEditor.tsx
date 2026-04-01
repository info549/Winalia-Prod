"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Eye, Edit3, Columns, Maximize2 } from 'lucide-react';
import EditorPreview from '../EditorPreview';

interface SplitViewEditorProps {
  content: string;
  title?: string;
  onContentChange?: (content: string) => void;
  children?: React.ReactNode;
}

type ViewMode = 'edit' | 'split' | 'preview';

export default function SplitViewEditor({
  content,
  title,
  onContentChange,
  children,
}: SplitViewEditorProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('edit');
  const [syncScroll, setSyncScroll] = useState(true);
  const editorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Synchronized scrolling
  useEffect(() => {
    if (!syncScroll || viewMode !== 'split') return;

    const handleEditorScroll = () => {
      if (editorRef.current && previewRef.current) {
        const scrollPercentage =
          editorRef.current.scrollTop /
          (editorRef.current.scrollHeight - editorRef.current.clientHeight);
        previewRef.current.scrollTop =
          scrollPercentage *
          (previewRef.current.scrollHeight - previewRef.current.clientHeight);
      }
    };

    const handlePreviewScroll = () => {
      if (editorRef.current && previewRef.current) {
        const scrollPercentage =
          previewRef.current.scrollTop /
          (previewRef.current.scrollHeight - previewRef.current.clientHeight);
        editorRef.current.scrollTop =
          scrollPercentage *
          (editorRef.current.scrollHeight - editorRef.current.clientHeight);
      }
    };

    const editor = editorRef.current;
    const preview = previewRef.current;

    editor?.addEventListener('scroll', handleEditorScroll);
    preview?.addEventListener('scroll', handlePreviewScroll);

    return () => {
      editor?.removeEventListener('scroll', handleEditorScroll);
      preview?.removeEventListener('scroll', handlePreviewScroll);
    };
  }, [syncScroll, viewMode]);

  return (
    <div className="flex flex-col h-full">
      {/* View Mode Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('edit')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'edit'
                ? 'bg-white dark:bg-gray-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={() => setViewMode('split')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'split'
                ? 'bg-white dark:bg-gray-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Columns className="w-4 h-4" />
            <span>Split</span>
          </button>
          <button
            onClick={() => setViewMode('preview')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'preview'
                ? 'bg-white dark:bg-gray-900 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
        </div>

        {viewMode === 'split' && (
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <input
                type="checkbox"
                checked={syncScroll}
                onChange={(e) => setSyncScroll(e.target.checked)}
                className="rounded border-gray-300 dark:border-gray-600 text-brand-600 focus:ring-brand-500"
              />
              <span>Sync scroll</span>
            </label>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'edit' && (
          <div ref={editorRef} className="h-full overflow-y-auto">
            {children}
          </div>
        )}

        {viewMode === 'split' && (
          <div className="grid grid-cols-2 gap-px h-full bg-gray-200 dark:bg-gray-800">
            <div ref={editorRef} className="overflow-y-auto bg-white dark:bg-gray-900">
              {children}
            </div>
            <div
              ref={previewRef}
              className="overflow-y-auto bg-white dark:bg-gray-900 p-6"
            >
              <EditorPreview content={content} title={title} />
            </div>
          </div>
        )}

        {viewMode === 'preview' && (
          <div ref={previewRef} className="h-full overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto">
              <EditorPreview content={content} title={title} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
