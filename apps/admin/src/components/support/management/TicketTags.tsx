"use client";

import React, { useState } from 'react';
import { Tag, X, Plus, Edit2, Trash2 } from 'lucide-react';

interface TicketTag {
  id: string;
  name: string;
  color: string;
}

interface TicketTagsProps {
  tags?: TicketTag[];
  onAddTag?: (tag: TicketTag) => void;
  onRemoveTag?: (tagId: string) => void;
  editable?: boolean;
}

export default function TicketTags({ tags = [], onAddTag, onRemoveTag, editable = true }: TicketTagsProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [selectedColor, setSelectedColor] = useState('blue');

  const availableColors = [
    { name: 'blue', bg: 'bg-blue-100 dark:bg-blue-500/20', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800' },
    { name: 'green', bg: 'bg-green-100 dark:bg-green-500/20', text: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-800' },
    { name: 'red', bg: 'bg-red-100 dark:bg-red-500/20', text: 'text-red-700 dark:text-red-400', border: 'border-red-200 dark:border-red-800' },
    { name: 'yellow', bg: 'bg-yellow-100 dark:bg-yellow-500/20', text: 'text-yellow-700 dark:text-yellow-400', border: 'border-yellow-200 dark:border-yellow-800' },
    { name: 'purple', bg: 'bg-purple-100 dark:bg-purple-500/20', text: 'text-purple-700 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800' },
    { name: 'pink', bg: 'bg-pink-100 dark:bg-pink-500/20', text: 'text-pink-700 dark:text-pink-400', border: 'border-pink-200 dark:border-pink-800' },
    { name: 'orange', bg: 'bg-orange-100 dark:bg-orange-500/20', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-800' },
    { name: 'cyan', bg: 'bg-cyan-100 dark:bg-cyan-500/20', text: 'text-cyan-700 dark:text-cyan-400', border: 'border-cyan-200 dark:border-cyan-800' },
  ];

  const getColorClasses = (colorName: string) => {
    return availableColors.find(c => c.name === colorName) || availableColors[0];
  };

  const handleAddTag = () => {
    if (newTagName.trim() && onAddTag) {
      onAddTag({
        id: Date.now().toString(),
        name: newTagName.trim(),
        color: selectedColor,
      });
      setNewTagName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => {
        const colorClasses = getColorClasses(tag.color);
        return (
          <div
            key={tag.id}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${colorClasses.border} ${colorClasses.bg} group`}
          >
            <Tag className={`w-3 h-3 ${colorClasses.text}`} />
            <span className={`text-xs font-medium ${colorClasses.text}`}>
              {tag.name}
            </span>
            {editable && onRemoveTag && (
              <button
                onClick={() => onRemoveTag(tag.id)}
                className={`opacity-0 group-hover:opacity-100 transition-opacity ${colorClasses.text} hover:opacity-75`}
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        );
      })}

      {editable && !isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-dashed border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          <Plus className="w-3 h-3" />
          <span className="text-xs font-medium">Add Tag</span>
        </button>
      )}

      {isAdding && (
        <div className="inline-flex items-center gap-2 p-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <input
            type="text"
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddTag();
              if (e.key === 'Escape') setIsAdding(false);
            }}
            placeholder="Tag name"
            className="w-24 px-2 py-1 text-xs border-none bg-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
            autoFocus
          />
          <div className="flex items-center gap-1">
            {availableColors.slice(0, 4).map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-4 h-4 rounded-full ${color.bg} border-2 ${
                  selectedColor === color.name ? 'border-gray-900 dark:border-white' : 'border-transparent'
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleAddTag}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-success-600"
          >
            <Plus className="w-3 h-3" />
          </button>
          <button
            onClick={() => setIsAdding(false)}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
