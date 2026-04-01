"use client";

import React, { useState } from 'react';
import { Check, X, Tag, UserPlus, AlertTriangle, Archive, Trash2 } from 'lucide-react';

interface BulkActionsToolbarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkStatusChange?: (status: string) => void;
  onBulkAssign?: () => void;
  onBulkPriorityChange?: (priority: string) => void;
  onBulkTag?: () => void;
  onBulkArchive?: () => void;
  onBulkDelete?: () => void;
}

export default function BulkActionsToolbar({
  selectedCount,
  onClearSelection,
  onBulkStatusChange,
  onBulkAssign,
  onBulkPriorityChange,
  onBulkTag,
  onBulkArchive,
  onBulkDelete,
}: BulkActionsToolbarProps) {
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);

  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4">
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xl p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
              <Check className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {selectedCount} selected
            </span>
          </div>

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

          {/* Status Change */}
          {onBulkStatusChange && (
            <div className="relative">
              <button
                onClick={() => setShowStatusMenu(!showStatusMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
              >
                <Check className="w-4 h-4" />
                Status
              </button>
              {showStatusMenu && (
                <div className="absolute bottom-full mb-2 left-0 w-40 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
                  <button
                    onClick={() => {
                      onBulkStatusChange('open');
                      setShowStatusMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    Open
                  </button>
                  <button
                    onClick={() => {
                      onBulkStatusChange('in_progress');
                      setShowStatusMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    In Progress
                  </button>
                  <button
                    onClick={() => {
                      onBulkStatusChange('resolved');
                      setShowStatusMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    Resolved
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Assign */}
          {onBulkAssign && (
            <button
              onClick={onBulkAssign}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              Assign
            </button>
          )}

          {/* Priority */}
          {onBulkPriorityChange && (
            <div className="relative">
              <button
                onClick={() => setShowPriorityMenu(!showPriorityMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
              >
                <AlertTriangle className="w-4 h-4" />
                Priority
              </button>
              {showPriorityMenu && (
                <div className="absolute bottom-full mb-2 left-0 w-32 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
                  <button
                    onClick={() => {
                      onBulkPriorityChange('low');
                      setShowPriorityMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    Low
                  </button>
                  <button
                    onClick={() => {
                      onBulkPriorityChange('medium');
                      setShowPriorityMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => {
                      onBulkPriorityChange('high');
                      setShowPriorityMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    High
                  </button>
                  <button
                    onClick={() => {
                      onBulkPriorityChange('urgent');
                      setShowPriorityMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-error-600 dark:text-error-400"
                  >
                    Urgent
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tag */}
          {onBulkTag && (
            <button
              onClick={onBulkTag}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Tag className="w-4 h-4" />
              Tag
            </button>
          )}

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

          {/* Archive */}
          {onBulkArchive && (
            <button
              onClick={onBulkArchive}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Archive className="w-4 h-4" />
              Archive
            </button>
          )}

          {/* Delete */}
          {onBulkDelete && (
            <button
              onClick={onBulkDelete}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-error-50 dark:hover:bg-error-900/20 text-sm font-medium text-error-600 dark:text-error-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          )}

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

          {/* Clear Selection */}
          <button
            onClick={onClearSelection}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
