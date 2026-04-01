"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, FileText, Sparkles, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/lib/toast";
import { getBlogCategories, getBlogTags } from "@/lib/data";
import { useBlogArticleActions } from "@/hooks/actions/useBlogArticleActions";
import { useBlogArticlesData } from "@/hooks/data/useBlogArticlesData";
import ArticleEditor from "@/components/blog/editor/ArticleEditor";
import type { ArticleEditorState } from "@/components/blog/editor/hooks/useArticleEditor";
import type { BlogCategory } from "@/types";

export default function BlogNewPage() {
  const router = useRouter();
  const { user, hasActionPermission } = useAuth();
  const { addToast } = useToast();
  const editorContainerRef = useRef<HTMLDivElement>(null);

  const [draftId, setDraftId] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [initProgress, setInitProgress] = useState(0);

  // Data hooks for article actions
  const { articles, dispatch } = useBlogArticlesData({});
  const { createArticle, autosaveDraft, isSubmitting } = useBlogArticleActions({
    articles,
    dispatch,
    currentUserId: user?.id ?? "",
    currentUserName: user?.name ?? "",
  });

  // Permission check
  const canCreate = hasActionPermission("blog:create");

  // Create a draft on mount
  useEffect(() => {
    if (!canCreate) {
      addToast({
        type: "error",
        title: "Unauthorized",
        message: "You don't have permission to create articles.",
      });
      router.push("/blog");
      return;
    }

    // Create an empty draft
    const initDraft = async () => {
      setIsInitializing(true);
      setInitProgress(0);
      
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setInitProgress(prev => Math.min(prev + 10, 90));
      }, 100);
      
      try {
        const result = await createArticle({
          title: "Untitled Draft",
          excerpt: "",
          category: "news",
          tags: [],
        });

        // Even if API simulation fails, we have the articleId and can proceed
        // The optimistic update has already added the article to the state
        if (result.articleId) {
          clearInterval(progressInterval);
          setInitProgress(100);
          setDraftId(result.articleId);
          
          // Small delay to show completion
          await new Promise(resolve => setTimeout(resolve, 300));
          setIsInitializing(false);
          
          // Focus editor
          requestAnimationFrame(() => {
            const titleInput = editorContainerRef.current?.querySelector<HTMLInputElement>('input[aria-label="Article title"]');
            titleInput?.focus();
            titleInput?.select();
          });
        } else {
          // No articleId returned - this shouldn't happen
          clearInterval(progressInterval);
          console.error('Failed to create article:', result);
          setIsInitializing(false);
          addToast({
            type: "error",
            title: "Failed to Initialize",
            message: "Could not create draft article.",
          });
          router.push("/blog");
        }
      } catch (error) {
        clearInterval(progressInterval);
        console.error('Error creating article:', error);
        setIsInitializing(false);
        addToast({
          type: "error",
          title: "Error",
          message: "An unexpected error occurred.",
        });
        router.push("/blog");
      }
    };

    initDraft();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
  const handleSave = useCallback(
    (data: ArticleEditorState) => {
      if (!draftId) return;
      autosaveDraft(draftId, {
        title: data.title,
        excerpt: data.excerpt,
        tags: data.tags,
        category: data.category as BlogCategory,
        coverImageUrl: data.coverImageUrl || undefined,
      });
    },
    [draftId, autosaveDraft]
  );

  const handleSubmit = useCallback(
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

  // Initial editor data for a new article
  const initialEditorData: Partial<ArticleEditorState> = {
    title: "",
    content: "",
    excerpt: "",
    category: "news",
    tags: [],
    coverImageUrl: "",
    slug: "",
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    canonicalUrl: "",
    ogImageUrl: "",
    socialPreviewTitle: "",
    socialPreviewDescription: "",
    socialPreviewImageUrl: "",
  };

  return (
    <div className="min-h-screen">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/blog"
            className="w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 hover:scale-105"
            aria-label="Back to articles"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">New Article</h1>
              <Sparkles className="w-5 h-5 text-brand-500 animate-pulse" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Create and publish engaging content for your audience
            </p>
          </div>
        </div>
        
        {/* Status Badge */}
        {!isInitializing && draftId && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success-50 dark:bg-success-900/20 border border-success-200 dark:border-success-800">
            <CheckCircle2 className="w-4 h-4 text-success-600 dark:text-success-400" />
            <span className="text-sm font-medium text-success-700 dark:text-success-300">Draft Ready</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div ref={editorContainerRef}>
        {isInitializing ? (
          <div className="flex flex-col items-center justify-center py-24">
            {/* Modern Loading Card */}
            <div className="w-full max-w-md">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-lg">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
                      <FileText className="w-8 h-8 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center">
                      <Loader2 className="w-4 h-4 text-white animate-spin" />
                    </div>
                  </div>
                </div>
                
                {/* Text */}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Setting up your workspace
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Creating a new draft article...
                  </p>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${initProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Initializing...</span>
                    <span>{initProgress}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <ArticleEditor
            initialData={initialEditorData}
            onSave={handleSave}
            onSubmit={handleSubmit}
            canPublish={canPublish}
            articleId={draftId ?? undefined}
            editorId={user?.id}
            editorName={user?.name}
            availableCategories={categoryOptions}
            availableTags={tagOptions}
          />
          </div>
        )}
      </div>
    </div>
  );
}