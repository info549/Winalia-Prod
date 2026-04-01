"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/lib/toast";
import { getBlogArticleById, getBlogCategories, getBlogTags } from "@/lib/data";
import { canManageArticle, getDenialMessage } from "@/lib/blog/permissions";
import { useBlogArticleActions } from "@/hooks/actions/useBlogArticleActions";
import { useBlogArticlesData } from "@/hooks/data/useBlogArticlesData";
import ArticleEditor from "@/components/blog/editor/ArticleEditor";
import type { ArticleEditorState } from "@/components/blog/editor/hooks/useArticleEditor";
import type { BlogArticle, BlogCategory } from "@/types";

function EditorSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-lg w-2/3" />
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          <div className="h-[500px] bg-gray-200 dark:bg-gray-800 rounded-xl" />
        </div>
        <div className="w-full lg:w-80 space-y-4">
          <div className="h-40 bg-gray-200 dark:bg-gray-800 rounded-xl" />
          <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-xl" />
          <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function ErrorBanner({ title, message, onRetry }: { title: string; message: string; onRetry?: () => void }) {
  return (
    <div className="rounded-xl border border-error-200 dark:border-error-800 bg-error-50 dark:bg-error-900/20 p-6 text-center">
      <AlertCircle className="w-10 h-10 text-error-500 mx-auto mb-3" />
      <h2 className="text-lg font-semibold text-error-700 dark:text-error-400 mb-1">{title}</h2>
      <p className="text-sm text-error-600 dark:text-error-500 mb-4">{message}</p>
      <div className="flex items-center justify-center gap-3">
        <Link
          href="/blog"
          className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Back to Articles
        </Link>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 rounded-lg bg-brand-500 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}

export default function BlogEditPage() {
  const params = useParams();
  const router = useRouter();
  const { user, hasActionPermission } = useAuth();
  const { addToast } = useToast();
  const editorContainerRef = useRef<HTMLDivElement>(null);

  const articleId = params.id as string;

  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Data hooks for article actions
  const { articles, dispatch } = useBlogArticlesData({});
  const { autosaveDraft } = useBlogArticleActions({
    articles,
    dispatch,
    currentUserId: user?.id ?? "",
    currentUserName: user?.name ?? "",
  });

  // Fetch article data
  const loadArticle = React.useCallback(() => {
    setLoading(true);
    setError(null);

    // Simulate async fetch
    setTimeout(() => {
      const found = getBlogArticleById(articleId);
      if (!found) {
        setError("Article not found");
        setLoading(false);
        return;
      }

      // Permission check
      if (!canManageArticle(user, found, "blog:edit_own")) {
        setError(getDenialMessage("blog:edit_own"));
        setLoading(false);
        return;
      }

      setArticle(found);
      setLoading(false);

      // Focus editor after load
      requestAnimationFrame(() => {
        const titleInput = editorContainerRef.current?.querySelector<HTMLInputElement>('input[aria-label="Article title"]');
        titleInput?.focus();
      });
    }, 300);
  }, [articleId, user]);

  useEffect(() => {
    loadArticle();
  }, [loadArticle]);

  // Categories and tags for the editor
  const blogCategories = getBlogCategories();
  const blogTags = getBlogTags();

  const categoryOptions = blogCategories.map((c) => ({
    slug: c.slug as BlogCategory,
    name: c.name,
    featured: c.featured,
  }));

  const tagOptions = blogTags.map((t) => ({ slug: t.slug, name: t.name }));

  // Handlers
  const handleSave = React.useCallback(
    (data: ArticleEditorState) => {
      if (!article) return;
      autosaveDraft(article.id, {
        title: data.title,
        excerpt: data.excerpt,
        tags: data.tags,
        category: data.category as BlogCategory,
        coverImageUrl: data.coverImageUrl || undefined,
      });
    },
    [article, autosaveDraft]
  );

  const handleSubmit = React.useCallback(
    (data: ArticleEditorState) => {
      addToast({
        type: "success",
        title: "Submitted for Review",
        message: `"${data.title}" has been submitted.`,
      });
      router.push("/blog");
    },
    [addToast, router]
  );

  const canPublish = user?.role === "admin" || user?.role === "management";

  // Build initial editor state from article
  const initialEditorData: Partial<ArticleEditorState> | undefined = article
    ? {
        title: article.title,
        content: article.content,
        excerpt: article.excerpt,
        category: article.category,
        tags: article.tags,
        coverImageUrl: article.coverImageUrl ?? "",
        slug: article.slug,
        metaTitle: article.seo?.metaTitle ?? "",
        metaDescription: article.seo?.metaDescription ?? "",
        keywords: article.seo?.keywords ?? [],
        canonicalUrl: article.seo?.canonicalUrl ?? "",
        ogImageUrl: article.seo?.ogImageUrl ?? "",
        socialPreviewTitle: "",
        socialPreviewDescription: "",
        socialPreviewImageUrl: "",
      }
    : undefined;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/blog"
          className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          aria-label="Back to articles"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            {loading ? "Loading..." : article ? "Edit Article" : "Article"}
          </h1>
          {article && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Last updated {new Date(article.updatedAt).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div ref={editorContainerRef}>
        {loading ? (
          <EditorSkeleton />
        ) : error ? (
          <ErrorBanner title="Cannot Load Article" message={error} onRetry={loadArticle} />
        ) : article && initialEditorData ? (
          <ArticleEditor
            initialData={initialEditorData}
            onSave={handleSave}
            onSubmit={handleSubmit}
            canPublish={canPublish}
            articleId={article.id}
            editorId={user?.id}
            editorName={user?.name}
            availableCategories={categoryOptions}
            availableTags={tagOptions}
          />
        ) : null}
      </div>
    </div>
  );
}