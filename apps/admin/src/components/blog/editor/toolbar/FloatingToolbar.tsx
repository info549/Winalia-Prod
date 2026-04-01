"use client";

import React, { useEffect, useState, useRef } from 'react';
import { Bold, Italic, Underline, Link, Highlighter, Code } from 'lucide-react';
import type { FormatAction } from '../hooks/useArticleEditor';

interface FloatingToolbarProps {
  onFormat: (action: FormatAction) => void;
  onLinkInsert?: () => void;
}

export default function FloatingToolbar({ onFormat, onLinkInsert }: FloatingToolbarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const toolbarRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { id: 'bold', label: 'Bold', icon: Bold, shortcut: '⌘B' },
    { id: 'italic', label: 'Italic', icon: Italic, shortcut: '⌘I' },
    { id: 'underline', label: 'Underline', icon: Underline, shortcut: '⌘U' },
    { id: 'highlight', label: 'Highlight', icon: Highlighter },
    { id: 'code', label: 'Code', icon: Code, shortcut: '⌘E' },
    { id: 'link', label: 'Link', icon: Link, shortcut: '⌘K', isCustom: true },
  ];

  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      
      if (!selection || selection.isCollapsed || selection.toString().trim() === '') {
        setIsVisible(false);
        return;
      }

      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();

      if (rect.width === 0 && rect.height === 0) {
        setIsVisible(false);
        return;
      }

      // Position the toolbar above the selection
      const toolbarWidth = 280; // Approximate width
      const toolbarHeight = 48;
      
      setPosition({
        top: rect.top + window.scrollY - toolbarHeight - 8,
        left: rect.left + window.scrollX + (rect.width / 2) - (toolbarWidth / 2),
      });
      
      setIsVisible(true);
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('mouseup', handleSelectionChange);

    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('mouseup', handleSelectionChange);
    };
  }, []);

  const handleActionClick = (action: typeof quickActions[0]) => {
    if (action.isCustom && action.id === 'link' && onLinkInsert) {
      onLinkInsert();
    } else {
      onFormat({
        id: action.id,
        label: action.label,
        icon: action.id,
      });
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={toolbarRef}
      className="fixed z-50 animate-in fade-in slide-in-from-bottom-2 duration-200"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div className="flex items-center gap-1 px-2 py-2 bg-gray-900 dark:bg-gray-800 rounded-lg shadow-xl border border-gray-700">
        {quickActions.map((action, index) => (
          <React.Fragment key={action.id}>
            <button
              onClick={() => handleActionClick(action)}
              title={`${action.label}${action.shortcut ? ` (${action.shortcut})` : ''}`}
              className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
              onMouseDown={(e) => e.preventDefault()} // Prevent losing selection
            >
              <action.icon className="w-4 h-4" />
            </button>
            {index === 2 && <div className="w-px h-6 bg-gray-700 mx-1" />}
          </React.Fragment>
        ))}
      </div>
      
      {/* Arrow pointer */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-1">
        <div className="w-2 h-2 bg-gray-900 dark:bg-gray-800 border-r border-b border-gray-700 rotate-45" />
      </div>
    </div>
  );
}
