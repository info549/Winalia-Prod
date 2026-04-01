"use client";

import React, { useRef } from 'react';
import { X, Calendar, User, Tag, FolderOpen } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { BLOG_CATEGORIES } from '@/types';
import type { BlogArticle, BlogArticleSummary } from '@/types';
import { sanitizeHTML } from '@/lib/sanitize';

interface ArticlePreviewModalProps {
  article: BlogArticle | BlogArticleSummary;
  /** Full content HTML — pass separately if using BlogArticleSummary */
  contentHtml?: string;
  onClose: () => void;
}

export default function ArticlePreviewModal({
  article,
  contentHtml,
  onClose,
}: ArticlePreviewModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const categoryLabel =
    BLOG_CATEGORIES.find((c) => c.value === article.category)?.label ?? article.category;

  const body = contentHtml ?? ('content' in article ? (article as BlogArticle).content : '');

  return (
    <div className="fixed inset-0 z-[999999] flex items-start justify-center overflow-y-auto bg-black/50 dark:bg-black/70 p-4 sm:p-8" onClick={onClose}>
      <div
        ref={modalRef}
        role="dialog"
        aria-labelledby="preview-title"
        className="relative w-full max-w-3xl rounded-2xl bg-white dark:bg-gray-900 shadow-theme-xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
          aria-label="Close preview"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cover image */}
        {article.coverImageUrl ? (
          <div className="w-full h-48 sm:h-64 bg-gray-200 dark:bg-gray-800 overflow-hidden">
            <img
              src={article.coverImageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-full h-32 bg-gradient-to-br from-brand-500/20 to-brand-600/10 dark:from-brand-500/10 dark:to-brand-600/5" />
        )}

        {/* Content */}
        <div className="px-6 sm:px-10 py-8">
          {/* Status badge */}
          <div className="flex items-center gap-2 mb-4">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                article.status === 'published'
                  ? 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400'
                  : article.status === 'pending_review'
                  ? 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400'
                  : article.status === 'draft'
                  ? 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400'
                  : 'bg-blue-light-100 text-blue-light-700 dark:bg-blue-light-500/20 dark:text-blue-light-400'
              }`}
            >
              {article.status.replace('_', ' ')}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <FolderOpen className="w-3 h-3" />
              {categoryLabel}
            </span>
          </div>

          {/* Title */}
          <h1
            id="preview-title"
            className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-4"
          >
            {article.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 pb-6 border-b border-gray-200 dark:border-gray-800">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              {article.authorName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(article.publishedAt ?? article.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            {article.tags.length > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                {article.tags.join(', ')}
              </span>
            )}
          </div>

          {/* Excerpt */}
          {article.excerpt && (
            <p className="text-lg text-gray-600 dark:text-gray-300 italic mb-6 leading-relaxed">
              {article.excerpt}
            </p>
          )}

          {/* Body */}
          {body ? (
            <article
              className="text-gray-800 dark:text-gray-200 leading-relaxed [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mt-8 [&_h1]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-5 [&_h3]:mb-2 [&_p]:my-3 [&_a]:text-brand-500 [&_a]:hover:underline [&_blockquote]:border-l-4 [&_blockquote]:border-brand-500 [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-4 [&_blockquote]:text-gray-500 [&_blockquote]:italic [&_pre]:bg-gray-100 [&_pre]:dark:bg-gray-800 [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:my-4 [&_pre]:text-sm [&_pre]:overflow-x-auto [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-4 [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:my-3 [&_li]:my-1"
              dangerouslySetInnerHTML={{ __html: sanitizeHTML(body) }}
            />
          ) : (
            <p className="text-gray-400 dark:text-gray-500 italic">No content body available in summary view.</p>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-10 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex justify-end">
          <button
            onClick={onClose}
            className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
