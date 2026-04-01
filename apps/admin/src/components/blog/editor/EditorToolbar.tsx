"use client";

import React, { useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Code,
  Link,
  Image,
  Table,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  FileCode,
  Eye,
  Pen,
} from 'lucide-react';
import type { FormatAction, EditorMode, EditorTab } from './hooks/useArticleEditor';
import { FORMAT_ACTIONS } from './hooks/useArticleEditor';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  'heading-1': Heading1,
  'heading-2': Heading2,
  'heading-3': Heading3,
  'heading-4': Heading4,
  bold: Bold,
  italic: Italic,
  underline: Underline,
  list: List,
  'list-ordered': ListOrdered,
  quote: Quote,
  code: Code,
  link: Link,
  image: Image,
  table: Table,
};

interface EditorToolbarProps {
  mode: EditorMode;
  activeTab: EditorTab;
  onFormat: (action: FormatAction) => void;
  onModeChange: (mode: EditorMode) => void;
  onTabChange: (tab: EditorTab) => void;
  onImageInsert?: () => void;
}

function ToolbarButton({
  action,
  onFormat,
  onImageInsert,
}: {
  action: FormatAction;
  onFormat: (action: FormatAction) => void;
  onImageInsert?: () => void;
}) {
  const [showTooltip, setShowTooltip] = useState(false);
  const Icon = ICON_MAP[action.icon];

  const handleClick = () => {
    if (action.id === 'image' && onImageInsert) {
      onImageInsert();
    } else {
      onFormat(action);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
        aria-label={`${action.label}${action.shortcut ? ` (${action.shortcut})` : ''}`}
      >
        {Icon ? <Icon className="w-4 h-4" /> : <span className="text-xs font-medium">{action.label}</span>}
      </button>

      {/* Tooltip */}
      {showTooltip && (
        <div
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg bg-gray-900 dark:bg-gray-700 text-white text-xs font-medium whitespace-nowrap z-50 pointer-events-none shadow-theme-lg"
        >
          <span>{action.label}</span>
          {action.shortcut && (
            <span className="ml-1.5 text-gray-400 dark:text-gray-300">
              {action.shortcut.replace('Ctrl', '⌘')}
            </span>
          )}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
            <div className="w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function EditorToolbar({
  mode,
  activeTab,
  onFormat,
  onModeChange,
  onTabChange,
  onImageInsert,
}: EditorToolbarProps) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
      {/* Tab row */}
      <div className="flex items-center justify-between px-3 pt-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onTabChange('write')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-sm font-medium transition-colors ${
              activeTab === 'write'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-b-0 border-gray-200 dark:border-gray-800'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Pen className="w-3.5 h-3.5" />
            Write
          </button>
          <button
            type="button"
            onClick={() => onTabChange('preview')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-sm font-medium transition-colors ${
              activeTab === 'preview'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-b-0 border-gray-200 dark:border-gray-800'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
        </div>

        {/* Mode toggle */}
        <button
          type="button"
          onClick={() => onModeChange(mode === 'richtext' ? 'markdown' : 'richtext')}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          aria-label={`Switch to ${mode === 'richtext' ? 'Markdown' : 'Rich Text'} mode`}
        >
          <FileCode className="w-3.5 h-3.5" />
          {mode === 'richtext' ? 'Markdown' : 'Rich Text'}
        </button>
      </div>

      {/* Formatting toolbar — only visible in write tab */}
      {activeTab === 'write' && (
        <div className="flex items-center gap-0.5 px-3 py-1.5 overflow-x-auto">
          {FORMAT_ACTIONS.map((action) => (
            <React.Fragment key={action.id}>
              <ToolbarButton
                action={action}
                onFormat={onFormat}
                onImageInsert={action.id === 'image' ? onImageInsert : undefined}
              />
              {action.dividerAfter && (
                <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1 flex-shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
