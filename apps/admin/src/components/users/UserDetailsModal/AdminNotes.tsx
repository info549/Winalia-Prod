import React, { useState } from 'react';
import { Plus, Pin, Edit, Trash2, AlertCircle, FileText, ShieldAlert, MessageSquare } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface AdminNote {
  id: string;
  userId: string;
  adminId: string;
  adminName: string;
  category: 'general' | 'warning' | 'investigation' | 'support';
  visibility: 'private' | 'team' | 'all';
  content: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AdminNotesProps {
  userId: string;
}

const categoryConfig = {
  general: { icon: FileText, color: 'bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400', label: 'General' },
  warning: { icon: AlertCircle, color: 'bg-warning-100 dark:bg-warning-500/20 text-warning-600 dark:text-warning-400', label: 'Warning' },
  investigation: { icon: ShieldAlert, color: 'bg-error-100 dark:bg-error-500/20 text-error-600 dark:text-error-400', label: 'Investigation' },
  support: { icon: MessageSquare, color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400', label: 'Support' },
};

// Mock notes data
const generateMockNotes = (): AdminNote[] => [
  {
    id: '1',
    userId: 'user-1',
    adminId: 'admin-1',
    adminName: 'John Admin',
    category: 'warning',
    visibility: 'team',
    content: 'User reported for inappropriate language in chat. First warning issued.',
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: '2',
    userId: 'user-1',
    adminId: 'admin-2',
    adminName: 'Sarah Manager',
    category: 'support',
    visibility: 'all',
    content: 'User contacted support regarding payment issue. Resolved by refunding transaction.',
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: '3',
    userId: 'user-1',
    adminId: 'admin-1',
    adminName: 'John Admin',
    category: 'general',
    visibility: 'private',
    content: 'Regular user, no issues. Good standing in community.',
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  },
];

export function AdminNotes({ userId }: AdminNotesProps) {
  const [notes, setNotes] = useState<AdminNote[]>(generateMockNotes());
  const [isAdding, setIsAdding] = useState(false);
  const [newNote, setNewNote] = useState({
    category: 'general' as AdminNote['category'],
    visibility: 'team' as AdminNote['visibility'],
    content: '',
  });

  const handleAddNote = () => {
    if (!newNote.content.trim()) return;

    const note: AdminNote = {
      id: Date.now().toString(),
      userId,
      adminId: 'current-admin',
      adminName: 'Current Admin',
      category: newNote.category,
      visibility: newNote.visibility,
      content: newNote.content,
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes([note, ...notes]);
    setNewNote({ category: 'general', visibility: 'team', content: '' });
    setIsAdding(false);
  };

  const handleTogglePin = (noteId: string) => {
    setNotes(notes.map(note => 
      note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
    ));
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId));
  };

  const sortedNotes = [...notes].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="space-y-4">
      {/* Add Note Button */}
      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">Add Note</span>
        </button>
      )}

      {/* Add Note Form */}
      {isAdding && (
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 bg-gray-50 dark:bg-gray-800/50">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category
                </label>
                <select
                  value={newNote.category}
                  onChange={(e) => setNewNote({ ...newNote, category: e.target.value as AdminNote['category'] })}
                  className="w-full h-9 rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 px-3 text-sm dark:text-white"
                >
                  <option value="general">General</option>
                  <option value="warning">Warning</option>
                  <option value="investigation">Investigation</option>
                  <option value="support">Support</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Visibility
                </label>
                <select
                  value={newNote.visibility}
                  onChange={(e) => setNewNote({ ...newNote, visibility: e.target.value as AdminNote['visibility'] })}
                  className="w-full h-9 rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 px-3 text-sm dark:text-white"
                >
                  <option value="private">Private</option>
                  <option value="team">Team</option>
                  <option value="all">All Admins</option>
                </select>
              </div>
            </div>
            <textarea
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              placeholder="Enter note content..."
              className="w-full h-24 rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 px-3 py-2 text-sm dark:text-white resize-none"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddNote}
                className="flex-1 px-4 py-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors text-sm font-medium"
              >
                Add Note
              </button>
              <button
                onClick={() => {
                  setIsAdding(false);
                  setNewNote({ category: 'general', visibility: 'team', content: '' });
                }}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-3">
        {sortedNotes.map((note) => {
          const config = categoryConfig[note.category];
          const Icon = config.icon;

          return (
            <div
              key={note.id}
              className={`rounded-xl border p-4 ${
                note.isPinned
                  ? 'border-brand-200 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-500/5'
                  : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${config.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${config.color}`}>
                        {config.label}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium">
                        {note.visibility}
                      </span>
                      {note.isPinned && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-400 text-xs font-medium">
                          <Pin className="w-3 h-3" />
                          Pinned
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleTogglePin(note.id)}
                        className={`min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                          note.isPinned ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400'
                        }`}
                        title={note.isPinned ? 'Unpin note' : 'Pin note'}
                      >
                        <Pin className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-error-600 dark:hover:text-error-400 transition-colors"
                        title="Delete note"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-900 dark:text-white mb-2">{note.content}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <span className="font-medium">{note.adminName}</span>
                    <span>•</span>
                    <span>{formatDateTime(note.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {sortedNotes.length === 0 && !isAdding && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No notes yet</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add a note to keep track of important information</p>
        </div>
      )}
    </div>
  );
}
