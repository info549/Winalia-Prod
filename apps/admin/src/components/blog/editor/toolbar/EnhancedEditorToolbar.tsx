"use client";

import React, { useState } from 'react';
import {
  Bold, Italic, Underline, Strikethrough, Highlighter,
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  List, ListOrdered, CheckSquare, Quote, Code, FileCode,
  Image, Video, Music, Paperclip, Link, Table, Columns,
  ChevronDown, Undo, Redo, Eraser, Palette, Type,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Minus, MoreHorizontal,
} from 'lucide-react';
import type { FormatAction } from '../hooks/useArticleEditor';

interface EnhancedEditorToolbarProps {
  onFormat: (action: FormatAction) => void;
  onImageInsert?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onClearFormat?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
}

interface ToolbarSection {
  id: string;
  label: string;
  items: ToolbarItem[];
}

interface ToolbarItem {
  id: string;
  label: string;
  icon: React.ElementType;
  action: string;
  shortcut?: string;
  isCustom?: boolean;
}

export default function EnhancedEditorToolbar({
  onFormat,
  onImageInsert,
  onUndo,
  onRedo,
  onClearFormat,
  canUndo = false,
  canRedo = false,
}: EnhancedEditorToolbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const sections: ToolbarSection[] = [
    {
      id: 'history',
      label: 'History',
      items: [
        { id: 'undo', label: 'Undo', icon: Undo, action: 'undo', shortcut: '⌘Z', isCustom: true },
        { id: 'redo', label: 'Redo', icon: Redo, action: 'redo', shortcut: '⌘⇧Z', isCustom: true },
      ],
    },
    {
      id: 'text',
      label: 'Text Formatting',
      items: [
        { id: 'bold', label: 'Bold', icon: Bold, action: 'bold', shortcut: '⌘B' },
        { id: 'italic', label: 'Italic', icon: Italic, action: 'italic', shortcut: '⌘I' },
        { id: 'underline', label: 'Underline', icon: Underline, action: 'underline', shortcut: '⌘U' },
        { id: 'strikethrough', label: 'Strikethrough', icon: Strikethrough, action: 'strikethrough' },
        { id: 'highlight', label: 'Highlight', icon: Highlighter, action: 'highlight' },
      ],
    },
    {
      id: 'alignment',
      label: 'Alignment',
      items: [
        { id: 'align-left', label: 'Align Left', icon: AlignLeft, action: 'align-left' },
        { id: 'align-center', label: 'Align Center', icon: AlignCenter, action: 'align-center' },
        { id: 'align-right', label: 'Align Right', icon: AlignRight, action: 'align-right' },
        { id: 'align-justify', label: 'Justify', icon: AlignJustify, action: 'align-justify' },
      ],
    },
    {
      id: 'lists',
      label: 'Lists',
      items: [
        { id: 'list', label: 'Bullet List', icon: List, action: 'list', shortcut: '⌘⇧8' },
        { id: 'list-ordered', label: 'Numbered List', icon: ListOrdered, action: 'list-ordered', shortcut: '⌘⇧7' },
        { id: 'checklist', label: 'Checklist', icon: CheckSquare, action: 'checklist' },
      ],
    },
    {
      id: 'blocks',
      label: 'Blocks',
      items: [
        { id: 'quote', label: 'Quote', icon: Quote, action: 'quote', shortcut: '⌘⇧>' },
        { id: 'code', label: 'Inline Code', icon: Code, action: 'code', shortcut: '⌘E' },
        { id: 'code-block', label: 'Code Block', icon: FileCode, action: 'code-block', shortcut: '⌘⌥C' },
        { id: 'divider', label: 'Divider', icon: Minus, action: 'divider' },
      ],
    },
    {
      id: 'media',
      label: 'Media',
      items: [
        { id: 'image', label: 'Image', icon: Image, action: 'image', shortcut: '⌘⇧I', isCustom: true },
        { id: 'video', label: 'Video', icon: Video, action: 'video' },
        { id: 'audio', label: 'Audio', icon: Music, action: 'audio' },
        { id: 'file', label: 'File', icon: Paperclip, action: 'file' },
      ],
    },
    {
      id: 'advanced',
      label: 'Advanced',
      items: [
        { id: 'link', label: 'Link', icon: Link, action: 'link', shortcut: '⌘K' },
        { id: 'table', label: 'Table', icon: Table, action: 'table' },
        { id: 'columns', label: 'Columns', icon: Columns, action: 'columns' },
      ],
    },
  ];

  const headings = [
    { id: 'heading-1', label: 'Heading 1', icon: Heading1, action: 'heading-1', shortcut: '⌘⌥1' },
    { id: 'heading-2', label: 'Heading 2', icon: Heading2, action: 'heading-2', shortcut: '⌘⌥2' },
    { id: 'heading-3', label: 'Heading 3', icon: Heading3, action: 'heading-3', shortcut: '⌘⌥3' },
    { id: 'heading-4', label: 'Heading 4', icon: Heading4, action: 'heading-4', shortcut: '⌘⌥4' },
    { id: 'heading-5', label: 'Heading 5', icon: Heading5, action: 'heading-5', shortcut: '⌘⌥5' },
    { id: 'heading-6', label: 'Heading 6', icon: Heading6, action: 'heading-6', shortcut: '⌘⌥6' },
  ];

  const handleItemClick = (item: ToolbarItem) => {
    if (item.isCustom) {
      if (item.id === 'undo' && onUndo) onUndo();
      else if (item.id === 'redo' && onRedo) onRedo();
      else if (item.id === 'image' && onImageInsert) onImageInsert();
    } else {
      onFormat({
        id: item.action,
        label: item.label,
        icon: item.id,
      });
    }
    setActiveDropdown(null);
  };

  const handleHeadingClick = (heading: ToolbarItem) => {
    onFormat({
      id: heading.action,
      label: heading.label,
      icon: heading.id,
    });
    setActiveDropdown(null);
  };

  return (
    <div className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-1 px-4 py-2 overflow-x-auto">
        {/* Headings Dropdown */}
        <div className="relative">
          <button
            onClick={() => setActiveDropdown(activeDropdown === 'headings' ? null : 'headings')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Type className="w-4 h-4" />
            <span>Headings</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          
          {activeDropdown === 'headings' && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
              {headings.map((heading) => (
                <button
                  key={heading.id}
                  onClick={() => handleHeadingClick(heading)}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <heading.icon className="w-4 h-4" />
                    <span>{heading.label}</span>
                  </div>
                  {heading.shortcut && (
                    <span className="text-xs text-gray-400">{heading.shortcut}</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1" />

        {/* Toolbar Sections */}
        {sections.map((section, sectionIndex) => (
          <React.Fragment key={section.id}>
            <div className="flex items-center gap-0.5">
              {section.items.map((item) => {
                const isDisabled = 
                  (item.id === 'undo' && !canUndo) ||
                  (item.id === 'redo' && !canRedo);

                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    disabled={isDisabled}
                    title={`${item.label}${item.shortcut ? ` (${item.shortcut})` : ''}`}
                    className={`p-2 rounded-lg transition-colors ${
                      isDisabled
                        ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
            {sectionIndex < sections.length - 1 && (
              <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1" />
            )}
          </React.Fragment>
        ))}

        {/* Clear Formatting */}
        <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1" />
        <button
          onClick={onClearFormat}
          title="Clear Formatting"
          className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <Eraser className="w-4 h-4" />
        </button>

        {/* Keyboard Shortcuts Toggle */}
        <div className="ml-auto">
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            className="px-3 py-2 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            ⌘ Shortcuts
          </button>
        </div>
      </div>

      {/* Keyboard Shortcuts Panel */}
      {showShortcuts && (
        <div className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sections.flatMap(s => s.items).filter(i => i.shortcut).map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs">
                <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                <kbd className="px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 font-mono text-gray-700 dark:text-gray-300">
                  {item.shortcut}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
