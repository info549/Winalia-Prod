"use client";

import React, { useState } from 'react';
import { MessageSquare, Lock, Send, Trash2, AtSign } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface InternalNote {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  mentions?: string[];
  isImportant?: boolean;
}

interface InternalNotesProps {
  notes?: InternalNote[];
  onAddNote?: (content: string, mentions: string[]) => void;
  onDeleteNote?: (noteId: string) => void;
}

export default function InternalNotes({ notes = [], onAddNote, onDeleteNote }: InternalNotesProps) {
  const [newNote, setNewNote] = useState('');
  const [showMentions, setShowMentions] = useState(false);

  const defaultNotes: InternalNote[] = [
    {
      id: '1',
      author: 'Jane Doe',
      content: 'Customer has been experiencing this issue for 3 days. Priority escalation recommended.',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      isImportant: true,
    },
    {
      id: '2',
      author: 'Bob Wilson',
      content: 'Similar issue reported in ticket #1234. Might be related to recent update.',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      mentions: ['@Jane Doe'],
    },
  ];

  const displayNotes = notes.length > 0 ? notes : defaultNotes;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.trim() && onAddNote) {
      const mentions = newNote.match(/@\w+/g) || [];
      onAddNote(newNote.trim(), mentions);
      setNewNote('');
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Lock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Internal Notes
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Private notes visible only to agents
          </p>
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {displayNotes.map((note) => (
          <div
            key={note.id}
            className={`rounded-xl p-4 ${
              note.isImportant
                ? 'bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800'
                : 'bg-gray-50 dark:bg-gray-800/50'
            } group`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-white text-xs font-semibold">
                  {note.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {note.author}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDateTime(note.createdAt)}
                  </p>
                </div>
              </div>
              {onDeleteNote && (
                <button
                  onClick={() => onDeleteNote(note.id)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-error-600 dark:text-error-400 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {note.content}
            </p>
            {note.mentions && note.mentions.length > 0 && (
              <div className="flex items-center gap-1 mt-2">
                <AtSign className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                <span className="text-xs text-brand-600 dark:text-brand-400">
                  {note.mentions.join(', ')}
                </span>
              </div>
            )}
          </div>
        ))}

        {displayNotes.length === 0 && (
          <div className="text-center py-8">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400">No internal notes yet</p>
          </div>
        )}
      </div>

      {/* Add Note Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add an internal note... Use @ to mention agents"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            rows={3}
          />
          {newNote.includes('@') && (
            <div className="absolute top-full left-0 mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg p-2 z-10">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Suggested agents:</p>
              {['Jane Doe', 'Bob Wilson', 'Alice Johnson'].map((agent) => (
                <button
                  key={agent}
                  type="button"
                  onClick={() => setNewNote(newNote + agent.split(' ')[0])}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-900 dark:text-white"
                >
                  @{agent}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="text-xs text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400"
            >
              <AtSign className="w-4 h-4 inline mr-1" />
              Mention
            </button>
          </div>
          <button
            type="submit"
            disabled={!newNote.trim()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
          >
            <Send className="w-4 h-4" />
            Add Note
          </button>
        </div>
      </form>
    </div>
  );
}
