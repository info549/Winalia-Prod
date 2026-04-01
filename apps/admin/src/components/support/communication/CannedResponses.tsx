"use client";

import React, { useState } from 'react';
import { MessageSquare, Search, Plus, Edit2, Trash2, Copy, Check } from 'lucide-react';

interface CannedResponse {
  id: string;
  title: string;
  content: string;
  category: string;
  usageCount: number;
}

interface CannedResponsesProps {
  onSelect?: (content: string) => void;
  onClose?: () => void;
}

export default function CannedResponses({ onSelect, onClose }: CannedResponsesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showNewTemplateModal, setShowNewTemplateModal] = useState(false);
  const [responses, setResponses] = useState<CannedResponse[]>([
    {
      id: '1',
      title: 'Welcome Message',
      content: 'Hello {{name}}, thank you for contacting support. We\'re here to help you with your inquiry.',
      category: 'general',
      usageCount: 145,
    },
    {
      id: '2',
      title: 'Account Verification',
      content: 'To verify your account, please provide your registered email address and account ID. This helps us ensure the security of your account.',
      category: 'account',
      usageCount: 89,
    },
    {
      id: '3',
      title: 'Billing Issue',
      content: 'I understand you\'re experiencing a billing issue. Let me review your account details and get this resolved for you right away.',
      category: 'billing',
      usageCount: 67,
    },
    {
      id: '4',
      title: 'Technical Support',
      content: 'Thank you for reporting this technical issue. To help us investigate, could you please provide: 1) Browser/device details 2) Steps to reproduce 3) Any error messages',
      category: 'technical',
      usageCount: 123,
    },
    {
      id: '5',
      title: 'Feature Request',
      content: 'Thank you for your feature suggestion! We appreciate your feedback and will forward this to our product team for consideration.',
      category: 'feature',
      usageCount: 45,
    },
    {
      id: '6',
      title: 'Issue Resolved',
      content: 'I\'m glad we could resolve this issue for you! If you have any other questions or concerns, please don\'t hesitate to reach out.',
      category: 'general',
      usageCount: 201,
    },
  ]);

  const categories = ['all', 'general', 'account', 'billing', 'technical', 'feature'];

  const filteredResponses = responses.filter(response => {
    const matchesSearch = response.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         response.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || response.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (id: string, content: string) => {
    if (onSelect) {
      onSelect(content);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleNewTemplate = () => {
    setShowNewTemplateModal(true);
  };

  const handleSaveTemplate = (title: string, content: string, category: string) => {
    const newTemplate: CannedResponse = {
      id: Date.now().toString(),
      title,
      content,
      category,
      usageCount: 0,
    };
    setResponses([...responses, newTemplate]);
    setShowNewTemplateModal(false);
  };

  const handleDeleteTemplate = (id: string) => {
    setResponses(responses.filter(r => r.id !== id));
  };

  return (
    <>
      {showNewTemplateModal && (
        <>
          <div 
            className="fixed inset-0 z-[999998] bg-black/50"
            onClick={() => setShowNewTemplateModal(false)}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-lg rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              New Template
            </h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleSaveTemplate(
                formData.get('title') as string,
                formData.get('content') as string,
                formData.get('category') as string
              );
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    required
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  >
                    <option value="general">General</option>
                    <option value="account">Account</option>
                    <option value="billing">Billing</option>
                    <option value="technical">Technical</option>
                    <option value="feature">Feature</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Content
                  </label>
                  <textarea
                    name="content"
                    required
                    rows={4}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowNewTemplateModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700"
                >
                  Save Template
                </button>
              </div>
            </form>
          </div>
        </>
      )}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Canned Responses
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Quick response templates
            </p>
          </div>
          <button 
            onClick={handleNewTemplate}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
          >
          <Plus className="w-4 h-4" />
          New Template
        </button>
      </div>

      {/* Search and Filter */}
      <div className="space-y-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search responses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Responses List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredResponses.map(response => (
          <div
            key={response.id}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {response.title}
                  </h4>
                  <span className="px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-xs font-medium text-brand-600 dark:text-brand-400 capitalize">
                    {response.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {response.content}
                </p>
              </div>
              <div className="flex items-center gap-1 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleCopy(response.id, response.content)}
                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
                  title="Copy to clipboard"
                >
                  {copiedId === response.id ? (
                    <Check className="w-4 h-4 text-success-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
                  title="Edit template"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteTemplate(response.id)}
                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-error-600 dark:text-error-400 transition-colors"
                  title="Delete template"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Used {response.usageCount} times</span>
            </div>
          </div>
        ))}
      </div>

      {filteredResponses.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No responses found</p>
        </div>
      )}
      </div>
    </>
  );
}
